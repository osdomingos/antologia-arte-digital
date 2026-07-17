import React, { useCallback, useMemo, useState } from "react";
import { MediaPlaceholder } from "../components/MediaPlaceholder.jsx";
import Lightbox from "../components/Lightbox.jsx";
import { assetUrl } from "../utils/assetUrl.js";

export function ArtworkPage({ artwork }) {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const lightboxImages = useMemo(() => {
    if (!artwork) {
      return [];
    }

    const images = [];

    if (artwork.portrait_url) {
      images.push({
        url: assetUrl(artwork.portrait_url),
        alt: `Retrato de ${artwork.artist_name}`,
        caption: artwork.artist_name,
        credit: "",
      });
    }

    if (artwork.hero_url) {
      images.push({
        url: assetUrl(artwork.hero_url),
        alt: artwork.title,
        caption: `${artwork.title}, ${artwork.year_label}`,
        credit: "",
      });
    }

    if (Array.isArray(artwork.gallery)) {
      artwork.gallery.forEach((media) => {
        if (media?.url) {
          images.push({
            url: assetUrl(media.url),
            alt: media.alt || artwork.title,
            caption: media.caption || "",
            credit: media.credit || "",
          });
        }
      });
    }

    return images;
  }, [artwork]);

  const openImage = useCallback(
    (url) => {
      const index = lightboxImages.findIndex(
        (image) => image.url === url
      );

      if (index !== -1) {
        setSelectedIndex(index);
      }
    },
    [lightboxImages]
  );

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPreviousImage = useCallback(() => {
    setSelectedIndex((currentIndex) => {
      if (currentIndex === null || lightboxImages.length === 0) {
        return null;
      }

      return (
        currentIndex - 1 + lightboxImages.length
      ) % lightboxImages.length;
    });
  }, [lightboxImages.length]);

  const showNextImage = useCallback(() => {
    setSelectedIndex((currentIndex) => {
      if (currentIndex === null || lightboxImages.length === 0) {
        return null;
      }

      return (currentIndex + 1) % lightboxImages.length;
    });
  }, [lightboxImages.length]);

  if (!artwork) {
    return (
      <div className="not-found">
        <div>
          <h1>Obra não encontrada</h1>
          <a href="#/">Voltar ao índice</a>
        </div>
      </div>
    );
  }

  const paragraphs = artwork.body_text
    ? artwork.body_text.split(/\n\s*\n/).filter(Boolean)
    : [];

  return (
    <>
      <article
        className="artwork-page"
        style={{
          background: artwork.period_color || "#8a45e6",
        }}
      >
        <header className="artwork-topbar">
          <a href="#/">← Voltar para o índice</a>
          <span>{artwork.year_label}</span>
        </header>

        <section className="artwork-heading">
          <h1>{artwork.title}</h1>
          <h2>{artwork.artist_name}</h2>
          <p>{artwork.artist_country}</p>

          <div className="tags">
            {artwork.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </section>

        <section className="artwork-intro-grid">
          <div className="artist-panel">
            <h3>Sobre o artista</h3>

            {artwork.portrait_url ? (
              <button
                className="zoomable-image portrait-button"
                type="button"
                aria-label={`Ampliar retrato de ${artwork.artist_name}`}
                onClick={() => openImage(assetUrl(artwork.portrait_url))}
              >
                <img
                  className="portrait"
                  src={assetUrl(artwork.portrait_url)}
                  alt={`Retrato de ${artwork.artist_name}`}
                />

                <span className="zoom-indicator">
                  Ampliar +
                </span>
              </button>
            ) : (
              <MediaPlaceholder
                label="Foto do artista"
                className="portrait-placeholder"
              />
            )}

            <p>
              {artwork.artist_bio ||
                "Minibio ainda não cadastrada."}
            </p>
          </div>

          <div className="hero-panel">
            {artwork.hero_url ? (
              <button
                className="zoomable-image hero-button"
                type="button"
                aria-label={`Ampliar imagem de ${artwork.title}`}
                onClick={() => openImage(assetUrl(artwork.hero_url))}
              >
                <img
                  className="hero-image"
                  src={assetUrl(artwork.hero_url)}
                  alt={artwork.title}
                />

                <span className="zoom-indicator">
                  Ampliar +
                </span>
              </button>
            ) : (
              <MediaPlaceholder
                label="Imagem ou vídeo principal"
                className="hero-placeholder"
              />
            )}

            <h3>{artwork.statement}</h3>
          </div>
        </section>

        <section className="work-text">
          <h3>Sobre a obra</h3>

          {paragraphs.length ? (
            paragraphs.map((paragraph, index) => (
              <p key={`${paragraph.slice(0, 30)}-${index}`}>
                {paragraph}
              </p>
            ))
          ) : (
            <p>Texto ainda não cadastrado.</p>
          )}
        </section>

        {artwork.quote_text && (
          <blockquote>
            “{artwork.quote_text}”

            {artwork.quote_author && (
              <cite>— {artwork.quote_author}</cite>
            )}
          </blockquote>
        )}

        <section className="gallery-section">
          <h3>Imagens e documentos</h3>

          <div className="gallery-grid">
            {artwork.gallery.length ? (
              artwork.gallery.map((media, index) => (
                <figure key={`${media.url}-${index}`}>
                  <button
                    className="zoomable-image gallery-image-button"
                    type="button"
                    aria-label={`Ampliar imagem ${
                      index + 1
                    } da obra ${artwork.title}`}
                    onClick={() => openImage(assetUrl(media.url))}
                  >
                    <img
                      src={assetUrl(media.url)}
                      alt={media.alt || artwork.title}
                    />

                    <span className="zoom-indicator">
                      Ampliar +
                    </span>
                  </button>

                  {media.caption && (
                    <figcaption>
                      {media.caption}
                    </figcaption>
                  )}
                </figure>
              ))
            ) : (
              [1, 2, 3, 4].map((item) => (
                <MediaPlaceholder
                  key={item}
                  label={`Imagem ${item}`}
                />
              ))
            )}
          </div>
        </section>

        <section className="video-section">
          <h3>Vídeos</h3>

          <div className="video-grid">
            {artwork.videos.length ? (
              artwork.videos.map((video, index) => (
                <a
                  className="video-card"
                  href={video.url}
                  target="_blank"
                  rel="noreferrer"
                  key={`${video.url}-${index}`}
                >
                  <strong>
                    {video.title || "Abrir vídeo"}
                  </strong>
                  <span>↗</span>
                </a>
              ))
            ) : (
              <MediaPlaceholder label="Vídeo ainda não cadastrado" />
            )}
          </div>
        </section>

        <section className="references-section">
          <h3>Referências</h3>

          {artwork.references.length ? (
            artwork.references.map(
              (reference, index) => (
                <a
                  href={reference.url}
                  target="_blank"
                  rel="noreferrer"
                  key={`${reference.url}-${index}`}
                >
                  <span>
                    {reference.label ||
                      reference.url}
                  </span>
                  <span>↗</span>
                </a>
              )
            )
          ) : (
            <p>Nenhuma referência cadastrada.</p>
          )}
        </section>
      </article>

      {selectedIndex !== null && (
        <Lightbox
          images={lightboxImages}
          selectedIndex={selectedIndex}
          onClose={closeLightbox}
          onPrevious={showPreviousImage}
          onNext={showNextImage}
        />
      )}
    </>
  );
}
