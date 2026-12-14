# Kronosx — Mídia e Parcerias (`@kronosx`)

Página profissional de parcerias e publicidade do criador `@kronosx`, construída em HTML, CSS e JavaScript puros para máximo desempenho em celular e computador.

## Estrutura do projeto

- `index.html` — Página principal com SEO (título, descrição, Open Graph e Twitter Card)
- `assets/styles.css` — Estilos visuais (escuro com verde neon e layout responsivo)
- `assets/config.js` — **Arquivo único para trocar o canal de contato** (Instagram Direct, WhatsApp ou E-mail comercial)
- `assets/app.js` — Interações (filtros de formato, construtor de briefing, botão de copiar, lightbox dos prints e gráfico de Reels)
- `assets/favicon.svg` — Ícone da aba do navegador
- `assets/img/` — Imagens otimizadas do personagem Kronos, prints reais do painel e `og-share.jpg` (1200×630)
- `.github/workflows/pages.yml` — Publicação automática no GitHub Pages a cada `push` na branch `main`

## Como trocar o canal de contato

Abra o arquivo `assets/config.js` e edite apenas `canal` e o campo correspondente:

- **E-mail comercial (padrão ativo):** `canal: "email"` (`kronos.mvp01@gmail.com`, assunto `"Proposta de parceria — @kronosx"`)
- **Direct do Instagram (segunda opção já integrada):** `https://ig.me/m/kronosx`
- **WhatsApp comercial:** mude para `canal: "whatsapp"` e preencha `whatsappNumero: "5511999999999"` (DDI + DDD + número, só números)

## Como conectar seu domínio próprio com HTTPS (GitHub Pages)

1. No seu provedor de domínio (Hostinger, Registro.br ou Cloudflare), adicione os 4 registros `A` apontando o domínio raiz (`@`) para os IPs do GitHub Pages:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
2. Adicione 1 registro `CNAME` com nome `www` apontando para `kronosxff.github.io`.
3. No GitHub, abra **Settings → Pages → Custom domain**, digite seu domínio (ex.: `kronosx.site`) e clique em **Save**.
4. Aguarde a verificação do DNS (alguns minutos) e marque **Enforce HTTPS**.
5. Atualize a URL da tag `og:image` e `twitter:image` em `index.html` para usar o novo domínio.
