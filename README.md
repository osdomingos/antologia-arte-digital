# Antologia de Arte Digital — versão estática

O site lê os conteúdos diretamente de arquivos JSON. Não usa Express, API ou SQLite.

## Rodar localmente

```powershell
npm install
npm run dev
```

## Gerar a versão de publicação

```powershell
npm run build
```

A pasta `dist/` gerada pode ser publicada em GitHub Pages, Netlify ou Vercel.

## Atualizar conteúdos

Os arquivos das obras ficam em:

```text
public/data/artworks/
```

Cada obra usa o nome do slug:

```text
public/data/artworks/oscillons.json
public/data/artworks/cysp-1.json
```

Para substituir conteúdo, copie os JSONs novos para essa pasta, mantendo os mesmos nomes. O arquivo `index.json` já contém as 61 obras e não precisa ser modificado ao atualizar os arquivos existentes.

Os caminhos registrados em `portrait_url`, `hero_url`, `gallery` e `videos` são utilizados exatamente como aparecem nos JSONs.
