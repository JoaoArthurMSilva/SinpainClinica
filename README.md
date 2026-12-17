# Site — Sinpain Passos (GitHub Pages)

Arquivos prontos para publicação direta no **GitHub Pages** (HTML, CSS e JavaScript separados, com caminhos relativos em `./assets/`).

## Estrutura
- `index.html` — Página principal (com favicon e meta tags Open Graph)
- `styles.css` — Estilos, gradiente pastel da paleta `#0E2F56` / `#17A479`, Hero com blur e cards interativos
- `script.js` — Navegação, menu mobile, acordeão de tratamentos e cards de benefícios
- `assets/` — Imagens oficiais usadas na página
- `.nojekyll` — Evita processamento desnecessário pelo Jekyll no GitHub Pages

## Como publicar
1. Crie um repositório público no GitHub (ex.: `sinpain-passos`).
2. Envie todo o conteúdo desta pasta (`index.html`, `styles.css`, `script.js`, `.nojekyll`, `README.md` e a pasta `assets/`) direto para a raiz da branch `main`.
3. No repositório, acesse **Settings → Pages → Build and deployment → Source: Deploy from a branch**, selecione `main` e `/ (root)`, e clique em **Save**.

## Trocar imagens do Instagram
Para substituir qualquer imagem por fotos salvas do `@sinpain_passos`, basta sobrescrever o arquivo correspondente dentro de `assets/` mantendo o mesmo nome.
