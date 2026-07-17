import React, { useMemo, useState } from "react";
import {
  artworkHref,
  getArtworkTags,
  normalizeText,
} from "../utils/artworkData";

export function ThemesPage({ artworks = [] }) {
  const [selectedTheme, setSelectedTheme] = useState("");

  const themes = useMemo(() => {
    const allThemes = new Set();

    artworks.forEach((artwork) => {
      getArtworkTags(artwork).forEach((theme) => allThemes.add(theme));
    });

    return [...allThemes].sort((a, b) =>
      normalizeText(a).localeCompare(normalizeText(b), "pt-BR")
    );
  }, [artworks]);

  const filteredArtworks = useMemo(() => {
    if (!selectedTheme) return [];

    return artworks.filter((artwork) =>
      getArtworkTags(artwork).some(
        (tag) => normalizeText(tag) === normalizeText(selectedTheme)
      )
    );
  }, [artworks, selectedTheme]);

  return (
    <main className="content-page themes-page">
      <header className="page-header">
        <p className="page-kicker">Navegação temática</p>
        <h1>Temas</h1>
        <p>
          Selecione um tema para visualizar as obras relacionadas. Uma mesma
          obra pode aparecer em diferentes categorias.
        </p>
      </header>

      <div className="theme-list" aria-label="Lista de temas">
        {themes.map((theme) => (
          <button
            type="button"
            key={theme}
            className={selectedTheme === theme ? "active" : ""}
            onClick={() =>
              setSelectedTheme(selectedTheme === theme ? "" : theme)
            }
          >
            {theme}
          </button>
        ))}
      </div>

      {selectedTheme && (
        <section className="theme-results">
          <h2>{selectedTheme}</h2>
          <p>{filteredArtworks.length} obra(s)</p>

          <div className="artwork-link-grid">
            {filteredArtworks.map((artwork) => (
              <a
                className="artwork-link-card"
                href={artworkHref(artwork)}
                key={artwork.slug}
              >
                <span>{artwork.artist_name}</span>
                <strong>{artwork.title}</strong>
                <small>{artwork.year_label}</small>
              </a>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
