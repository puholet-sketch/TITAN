# Deploy notes

## Фаза 1 — GitHub Pages (только витрина)

```bash
cd apps/web
npm run build
# залить dist/ в ветку gh-pages
```

В `astro.config.mjs` для project pages задайте `base: '/REPO/'` и `site`.

`PUBLIC_API_URL` пока пустой — заявки пишутся в `localStorage` (`titan-leads`).

## Фаза 2 — Lenovo + Docker

```bash
cd deploy
docker compose up -d --build
curl http://localhost:3001/health
```

## Фаза 3 — Cloudflare

1. Купить домен, NS → Cloudflare (free).
2. Витрину — на Cloudflare Pages (или GH Pages + CF proxy).
3. API — Cloudflare Tunnel на `api.yourdomain` → `localhost:3001`.
4. В Pages env: `PUBLIC_API_URL=https://api.yourdomain`.
