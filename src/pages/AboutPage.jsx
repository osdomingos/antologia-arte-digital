import React from "react";

export function AboutPage() {
  return (
    <main className="content-page text-page">
      <header className="page-header">
        <p className="page-kicker">Sobre</p>
        <h1>Sobre o projeto</h1>
      </header>

      <div className="prose">
        <p>
          A <strong>Antologia de Arte Digital</strong> é uma plataforma
          educacional criada para apresentar obras, artistas, linguagens e
          debates fundamentais da história da arte digital. O website organiza
          esse conteúdo em uma estrutura navegável, permitindo que cada
          visitante construa percursos por períodos, artistas e temas.
        </p>

        <p>
          O projeto também funciona como material de apoio para a oficina
          ministrada por Osmar Domingos. Durante a atividade, a antologia é
          utilizada para contextualizar práticas de net art, arte generativa,
          interfaces, mundos virtuais, inteligência artificial, performance em
          rede e outras formas de produção artística mediadas por tecnologia.
        </p>

        <p>
          A proposta não é estabelecer um cânone definitivo, mas oferecer uma
          introdução crítica e acessível, aproximando referências históricas de
          práticas contemporâneas e incentivando novas pesquisas, leituras e
          experiências.
        </p>

        <h2>Oficinas e contratação</h2>

        <p>
          A oficina pode ser adaptada para instituições culturais, escolas,
          universidades, grupos de estudo, festivais e programas de formação.
          Para propostas, informações e contratação, escreva para{" "}
          <a href="mailto:osdomingos@gmail.com">
            osdomingos@gmail.com
          </a>.
        </p>
      </div>
    </main>
  );
}
