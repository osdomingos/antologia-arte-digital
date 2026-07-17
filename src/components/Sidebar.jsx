import React from "react";

const menuItems = [
  { href: "#/", label: "Índice de obras" },
  { href: "#/artistas", label: "Artistas" },
  { href: "#/temas", label: "Temas" },
  { href: "#/sobre", label: "Sobre o projeto" },
  { href: "#/metodologia", label: "Metodologia" },
];

function isActive(href) {
  const current = window.location.hash || "#/";
  return href === "#/" ? current === "#/" : current.startsWith(href);
}

export function Sidebar() {
  return (
    <aside className="sidebar">
      <a className="site-title" href="#/">
        ANTOLOGIA<br />
        DE ARTE DIGITAL
      </a>

      <p className="site-intro">
        Uma linha do tempo de obras, artistas e ideias que moldaram a arte digital
        através de fronteiras.
      </p>

      <nav aria-label="Navegação principal">
        {menuItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={isActive(item.href) ? "active" : ""}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <a className="sidebar-search" href="#/buscar">
        Buscar <span aria-hidden="true">⌕</span>
      </a>

      <div className="sidebar-footer">
        <div>criado por Osmar Domingos</div>
        <div>
          <a href="mailto:osdomingos@gmail.com">osdomingos@gmail.com</a>
        </div>
        <div>
          <a
            href="https://www.instagram.com/os_domingos/"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
          {" · "}
          <a
            href="https://osmardomingos.com/"
            target="_blank"
            rel="noreferrer"
          >
            Website
          </a>
        </div>
      </div>
    </aside>
  );
}
