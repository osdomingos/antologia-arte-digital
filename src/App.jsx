import React, { useEffect, useState } from "react";
import { Sidebar } from "./components/Sidebar.jsx";

import { IndexPage } from "./pages/IndexPage.jsx";
import { ArtworkPage } from "./pages/ArtworkPage.jsx";
import { ArtistsPage } from "./pages/ArtistsPage.jsx";
import { ThemesPage } from "./pages/ThemesPage.jsx";
import { AboutPage } from "./pages/AboutPage.jsx";
import { MethodologyPage } from "./pages/MethodologyPage.jsx";
import { SearchPage } from "./pages/SearchPage.jsx";

import {
  getArtworkBySlug,
  listArtworks,
} from "./data/artworksRepository.js";

function readRoute() {
  const route = window.location.hash.replace(/^#\/?/, "");

  if (!route) {
    return { page: "index" };
  }

  if (route.startsWith("obra/")) {
    return {
      page: "artwork",
      slug: decodeURIComponent(route.slice(5)),
    };
  }

  const routes = {
    artistas: "artists",
    temas: "themes",
    sobre: "about",
    metodologia: "methodology",
    buscar: "search",
  };

  return {
    page: routes[route] ?? "index",
  };
}

export default function App() {
  const [route, setRoute] = useState(readRoute());
  const [artworks, setArtworks] = useState([]);
  const [artwork, setArtwork] = useState(null);
  const [loadingList, setLoadingList] = useState(true);
  const [loadingArtwork, setLoadingArtwork] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const onHashChange = () => {
      setRoute(readRoute());
      window.scrollTo({ top: 0, behavior: "instant" });
    };

    window.addEventListener("hashchange", onHashChange);

    return () => {
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadArtworkList() {
      try {
        setLoadingList(true);
        setError("");

        const data = await listArtworks();

        if (!cancelled) {
          setArtworks(Array.isArray(data) ? data : []);
        }
      } catch (loadError) {
        console.error(loadError);

        if (!cancelled) {
          setError("Não foi possível carregar o índice de obras.");
        }
      } finally {
        if (!cancelled) {
          setLoadingList(false);
        }
      }
    }

    loadArtworkList();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (route.page !== "artwork") {
      setArtwork(null);
      setLoadingArtwork(false);
      return;
    }

    let cancelled = false;

    async function loadArtwork() {
      try {
        setLoadingArtwork(true);
        setError("");

        const data = await getArtworkBySlug(route.slug);

        if (!cancelled) {
          setArtwork(data ?? null);

          if (!data) {
            setError("Obra não encontrada.");
          }
        }
      } catch (loadError) {
        console.error(loadError);

        if (!cancelled) {
          setArtwork(null);
          setError("Não foi possível carregar esta obra.");
        }
      } finally {
        if (!cancelled) {
          setLoadingArtwork(false);
        }
      }
    }

    loadArtwork();

    return () => {
      cancelled = true;
    };
  }, [route]);

  function renderPage() {
    if (error) {
      return (
        <section className="content-page error-page">
          <h1>Ocorreu um problema</h1>
          <p>{error}</p>
          <a href="#/">Voltar ao índice de obras</a>
        </section>
      );
    }

    if (route.page === "artwork") {
      if (loadingArtwork) {
        return <div className="loading">Carregando obra…</div>;
      }

      return artwork ? (
        <ArtworkPage artwork={artwork} />
      ) : (
        <section className="content-page error-page">
          <h1>Obra não encontrada</h1>
          <a href="#/">Voltar ao índice de obras</a>
        </section>
      );
    }

    if (loadingList) {
      return <div className="loading">Carregando…</div>;
    }

    switch (route.page) {
      case "artists":
        return <ArtistsPage artworks={artworks} />;

      case "themes":
        return <ThemesPage artworks={artworks} />;

      case "about":
        return <AboutPage />;

      case "methodology":
        return <MethodologyPage />;

      case "search":
        return <SearchPage artworks={artworks} />;

      case "index":
      default:
        return <IndexPage artworks={artworks} />;
    }
  }

  return (
    <div className="site-shell">
      <Sidebar />

      <div className="site-content">
        {renderPage()}
      </div>
    </div>
  );
}
