import React, { useMemo } from "react";
import { artworkHref, normalizeText } from "../utils/artworkData";

export function ArtistsPage({ artworks = [] }) {
  const artists = useMemo(() => {
    const grouped = new Map();

    artworks.forEach((artwork) => {
      const name = artwork.artist_name?.trim();
      if (!name) return;

      if (!grouped.has(name)) grouped.set(name, []);
      grouped.get(name).push(artwork);
    });

    return [...grouped.entries()].sort(([a], [b]) =>
      normalizeText(a).localeCompare(normalizeText(b), "pt-BR")
    );
  }, [artworks]);

  return (
    <main className="content-page artists-page">
      <header className="page-header">
        <p className="page-kicker">Navegação</p>
        <h1>Artistas</h1>
        <p>
          Lista alfabética dos artistas presentes na antologia. Cada nome leva
          às obras associadas a ele.
        </p>
      </header>

      <div className="artist-index">
        {artists.map(([artist, artistArtworks]) => (
          <section className="artist-entry" key={artist}>
            <h2>{artist}</h2>

            <ul>
              {artistArtworks
                .sort((a, b) => (a.start_year ?? 0) - (b.start_year ?? 0))
                .map((artwork) => (
                  <li key={artwork.slug}>
                    <a href={artworkHref(artwork)}>
                      {artwork.title}
                      {artwork.year_label ? `, ${artwork.year_label}` : ""}
                    </a>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
