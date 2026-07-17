import React, { useMemo, useState } from "react";
import { MediaPlaceholder } from "../components/MediaPlaceholder.jsx";
import { assetUrl } from "../utils/assetUrl.js";

export function IndexPage({ artworks }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return artworks;

    return artworks.filter((artwork) =>
      [
        artwork.title,
        artwork.artist_name,
        artwork.artist_country,
        artwork.year_label,
        artwork.medium,
        artwork.summary,
        ...artwork.tags
      ]
        .join(" ")
        .toLowerCase()
        .includes(value)
    );
  }, [artworks, query]);

  const periods = useMemo(() => {
    const grouped = new Map();

    filtered
      .slice()
      .sort((a, b) => a.start_year - b.start_year)
      .forEach((artwork) => {
        const key = artwork.period_label || "Sem período";

        if (!grouped.has(key)) {
          grouped.set(key, {
            label: key,
            color: artwork.period_color || "#8a45e6",
            artworks: []
          });
        }

        grouped.get(key).artworks.push(artwork);
      });

    return [...grouped.values()];
  }, [filtered]);

  return (
    <div className="index-page">
      <header className="index-header">
        <div>
          <h1>ÍNDICE DE OBRAS</h1>
          <p>
            Navegue por períodos para explorar obras marcantes da arte digital,
            com ênfase latino-americana e referências internacionais.
          </p>
        </div>

        <label className="search-box">
          <span>BUSCAR</span>

          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="obra, artista, tecnologia..."
          />
        </label>
      </header>

      <div className="period-nav">
        <button onClick={() => setQuery("")}>Todas</button>

        {periods.map((period) => (
          <a
            key={period.label}
            href={`#period-${slugify(period.label)}`}
          >
            {period.label}
          </a>
        ))}
      </div>

      <section className="timeline-index">
        {periods.map((period) => (
          <article
            className="period-band"
            id={`period-${slugify(period.label)}`}
            key={period.label}
            style={{ background: period.color }}
          >
            <div className="period-label">
              <h2>{period.label}</h2>
              <p>{period.artworks.length} obra(s)</p>
            </div>

            <div className="period-cards">
              {period.artworks.map((artwork) => (
                <a
                  className="work-card"
                  href={`#/obra/${artwork.slug}`}
                  key={artwork.id || artwork.slug}
                >
                  <div className="work-media">
                    {artwork.hero_url ? (
                      <img
                        src={assetUrl(artwork.hero_url)}
                        alt={artwork.title}
                      />
                    ) : (
                      <MediaPlaceholder label="Imagem" />
                    )}
                  </div>

                  <div className="work-info">
                    <small>
                      {artwork.artist_name}
                      {artwork.artist_country
                        ? ` (${artwork.artist_country})`
                        : ""}
                    </small>

                    <h3>{artwork.title}</h3>

                    <span>{artwork.year_label}</span>
                  </div>
                </a>
              ))}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

function slugify(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
