const DATA_ROOT = `${import.meta.env.BASE_URL}data/artworks`;

let indexPromise;
let artworksPromise;
const artworkCache = new Map();

function parseArray(value) {
  if (Array.isArray(value)) return value;
  if (!value) return [];

  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function normalizeArtwork(raw) {
  if (!raw) return null;

  return {
    ...raw,
    gallery: parseArray(raw.gallery ?? raw.gallery_json),
    videos: parseArray(raw.videos ?? raw.videos_json),
    references: parseArray(raw.references ?? raw.references_json),
    tags: parseArray(raw.tags ?? raw.tags_json)
  };
}

async function fetchJson(url) {
  const response = await fetch(url, { cache: "no-cache" });

  if (!response.ok) {
    throw new Error(`Não foi possível carregar ${url} (${response.status}).`);
  }

  return response.json();
}

async function loadIndex() {
  if (!indexPromise) {
    indexPromise = fetchJson(`${DATA_ROOT}/index.json`).then((data) => {
      if (!Array.isArray(data)) {
        throw new Error("public/data/artworks/index.json deve conter uma lista.");
      }

      return data.map((entry) =>
        typeof entry === "string" ? { slug: entry, file: `${entry}.json` } : entry
      );
    });
  }

  return indexPromise;
}

async function loadArtworkEntry(entry) {
  const slug = entry.slug || entry.file?.replace(/\.json$/i, "");

  if (artworkCache.has(slug)) {
    return artworkCache.get(slug);
  }

  const request = fetchJson(`${DATA_ROOT}/${entry.file || `${slug}.json`}`)
    .then(normalizeArtwork)
    .then((artwork) => {
      if (artwork && artwork.is_published !== 0 && artwork.is_published !== false) {
        return artwork;
      }
      return null;
    });

  artworkCache.set(slug, request);
  return request;
}

export async function listArtworks() {
  if (!artworksPromise) {
    artworksPromise = loadIndex()
      .then((entries) => Promise.all(entries.map(loadArtworkEntry)))
      .then((artworks) =>
        artworks
          .filter(Boolean)
          .sort((a, b) =>
            (Number(a.start_year) || 0) - (Number(b.start_year) || 0) ||
            String(a.title || "").localeCompare(String(b.title || ""), "pt-BR")
          )
      );
  }

  return artworksPromise;
}

export async function getArtworkBySlug(slug) {
  const entries = await loadIndex();
  const entry = entries.find((item) => item.slug === slug);
  return entry ? loadArtworkEntry(entry) : null;
}
