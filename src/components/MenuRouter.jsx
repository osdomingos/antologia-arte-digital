import React, { useEffect, useState } from "react";
import { ArtistsPage } from "../pages/ArtistsPage";
import { ThemesPage } from "../pages/ThemesPage";
import { AboutPage } from "../pages/AboutPage";
import { MethodologyPage } from "../pages/MethodologyPage";
import { SearchPage } from "../pages/SearchPage";

function useHashPath() {
  const [path, setPath] = useState(window.location.hash.slice(1) || "/");

  useEffect(() => {
    const updatePath = () => setPath(window.location.hash.slice(1) || "/");
    window.addEventListener("hashchange", updatePath);
    return () => window.removeEventListener("hashchange", updatePath);
  }, []);

  return path;
}

/**
 * Use este componente dentro do App e passe:
 * - artworks: array completo carregado dos JSONs
 * - home: página inicial já existente
 * - artworkPage: função que recebe o slug e retorna a página da obra
 */
export function MenuRouter({ artworks, home, artworkPage }) {
  const path = useHashPath();

  if (path === "/") return home;
  if (path === "/artistas") return <ArtistsPage artworks={artworks} />;
  if (path === "/temas") return <ThemesPage artworks={artworks} />;
  if (path === "/sobre") return <AboutPage />;
  if (path === "/metodologia") return <MethodologyPage />;
  if (path === "/buscar") return <SearchPage artworks={artworks} />;

  if (path.startsWith("/obra/")) {
    const slug = decodeURIComponent(path.replace("/obra/", ""));
    return artworkPage(slug);
  }

  return home;
}
