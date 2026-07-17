export function assetUrl(path) {
    if (!path) return "";
  
    // Não altera URLs externas
    if (
      path.startsWith("http://") ||
      path.startsWith("https://") ||
      path.startsWith("data:")
    ) {
      return path;
    }
  
    // Corrige caminhos para o GitHub Pages
    return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
  }
