export function parseJsonField(value, fallback = []) {
  if (Array.isArray(value)) return value;
  if (!value) return fallback;

  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export function getArtworkTags(artwork) {
  return parseJsonField(
    artwork.tags_json ?? artwork.tags ?? artwork.themes_json ?? artwork.themes,
    []
  )
    .map((tag) => (typeof tag === "string" ? tag : tag?.name ?? tag?.label))
    .filter(Boolean);
}

export function normalizeText(value = "") {
  return value
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function artworkHref(artwork) {
  return `#/obra/${artwork.slug}`;
}
