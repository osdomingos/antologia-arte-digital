import React from "react";

export function MethodologyPage() {
  return (
    <main className="content-page text-page">
      <header className="page-header">
        <p className="page-kicker">Como ler</p>
        <h1>Metodologia</h1>
      </header>

      <div className="prose">
        <p>
          A antologia organiza obras de arte digital em uma linha do tempo, mas
          não propõe uma evolução linear da tecnologia ou da arte. A cronologia
          funciona como ponto de entrada para observar permanências,
          transformações e reaparições de ideias em diferentes contextos.
        </p>

        <p>
          Cada página reúne informações básicas sobre a obra, apresentação do
          artista, comentário contextual, imagens, vídeos e referências para
          aprofundamento. Os textos foram redigidos e revisados para fins
          educativos, com linguagem introdutória e atenção ao contexto
          histórico de cada trabalho.
        </p>

        <p>
          Os temas funcionam como etiquetas transversais. Eles não pretendem
          encerrar a interpretação das obras, mas permitir comparações entre
          trabalhos de períodos e geografias diferentes. Por isso, uma mesma
          obra pode integrar várias categorias.
        </p>

        <p>
          A seleção combina trabalhos históricos e contemporâneos, dando
          atenção tanto a referências amplamente reconhecidas quanto a
          produções latino-americanas e práticas frequentemente menos
          representadas em narrativas tradicionais da arte e da tecnologia.
        </p>

        <p>
          Links externos são oferecidos como fontes complementares. Como obras
          digitais podem ser atualizadas, migradas ou retiradas da internet,
          alguns registros correspondem a documentação, preservação,
          entrevistas ou apresentações da obra em outros contextos.
        </p>
      </div>
    </main>
  );
}
