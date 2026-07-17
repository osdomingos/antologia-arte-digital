import React, { useMemo, useState } from "react";
import {
  artworkHref,
  getArtworkTags,
  normalizeText,
} from "../utils/artworkData";

export function SearchPage({ artworks = [] }) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const normalizedQuery = normalizeText(query);
    if (!normalizedQuery) return [];

    return artworks.filter((artwork) => {
      const searchable = [
        artwork.title,
        artwork.artist_name,
        artwork.summary,
        artwork.statement,
        artwork.body_text,
        ...getArtworkTags(artwork),
      ]
        .filter(Boolean)
        .join(" ");

      return normalizeText(searchable).includes(normalizedQuery);
    });
  }, [artworks, query]);

  return (
    <main className="content-page search-page">
      <header className="page-header">
        <p className="page-kicker">Pesquisa</p>
        <h1>Buscar</h1>
      </header>

      <label className="search-field">
        <span>Buscar por obra, artista, tema ou palavra-chave</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          autoFocus
        />
      </label>

      {query && (
        <div className="artwork-link-grid">
          {results.map((artwork) => (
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
      )}
    </main>
  );
}
