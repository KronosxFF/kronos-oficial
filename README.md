# KRONOS — Vitrine Digital Oficial (`@kronosx`)

Site estático multi-seção publicado no GitHub Pages em `https://kronosxff.github.io/kronos-parcerias/`.

## Estrutura de páginas internas

- `/` — Vitrine principal limpa (sem números/prints/prova social)
- `/codigo-das-views/` — Página completa de vendas do curso Código das Views (formatos em vídeo, prova real com prints do painel, o que vem dentro, planos Básico R$ 27 e Completo R$ 37 com checkout Cakto, garantia de 7 dias e FAQ)
- `/parcerias/` — Página de Mídia e Parcerias (preservada na íntegra com briefing para `kronos.mvp01@gmail.com`)
- `/skills/` — Índice das Skills Avulsas
  - `/skills/prompt-mestre-viral/`
  - `/skills/skill-de-roteiro-viral/`
  - `/skills/skill-de-edicao/`
  - `/skills/biblioteca-de-prompts/`
- `/comunidade/` — Espaço reservado para lançamento futuro com lista de espera

## Como ativar preços e checkouts das Skills Avulsas depois

Edite apenas o arquivo `assets/config.js`, na chave `window.KRONOS_SITE.skills`:

1. Preencha `preco` (ex.: `"R$ 19,90"`).
2. Cole o link de checkout em `checkoutUrl` (ex.: `"https://pay.cakto.com.br/..."`).
3. Faça commit e push na branch `main` — o GitHub Actions publica automaticamente.
