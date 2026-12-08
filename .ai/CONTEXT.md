---
project: TITAN
v: 4
---

# TITAN

Премиум-витрина городских рюкзаков / слингов (EDC), референс UX: bagandwallet.ru.
Ассортимент старта: 3 SKU (слинг ~6L, городской рюкзак ~20L, travel pack ~28L).

## Канон

- Витрина: **Astro 5 static** → сначала GitHub Pages, потом домен + Cloudflare.
- Бэк: **Docker на Lenovo** (заказы, остатки, лиды); наружу через CF Tunnel.
- Каталог: JSON/shared-пакет; провайдер commerce сменный (mock → own API).
- Бренд/копирайт TITAN — не клонировать чужие бренды/фото как свои.

## Стек

`apps/web` Astro + Tailwind · `apps/api` Node/Fastify · `deploy/docker-compose` · `packages/shared`
