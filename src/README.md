# Componentes do menu

Arquivos incluídos:

- `components/Sidebar.jsx`
- `components/MenuRouter.jsx`
- `pages/ArtistsPage.jsx`
- `pages/ThemesPage.jsx`
- `pages/AboutPage.jsx`
- `pages/MethodologyPage.jsx`
- `pages/SearchPage.jsx`
- `utils/artworkData.js`
- `menu-pages.css`

## Exemplo de uso no App

```jsx
import { Sidebar } from "./components/Sidebar";
import { MenuRouter } from "./components/MenuRouter";
import { HomePage } from "./pages/HomePage";
import { ArtworkPage } from "./pages/ArtworkPage";
import "./menu-pages.css";

export function App({ artworks }) {
  return (
    <div className="app-layout">
      <Sidebar />

      <MenuRouter
        artworks={artworks}
        home={<HomePage artworks={artworks} />}
        artworkPage={(slug) => (
          <ArtworkPage
            artwork={artworks.find((item) => item.slug === slug)}
          />
        )}
      />
    </div>
  );
}
```

O roteamento usa os mesmos links com `#` que já estavam no Sidebar, portanto não
exige instalar `react-router-dom`.
