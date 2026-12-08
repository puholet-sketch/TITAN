# TITANBAG — архитектура

## Цель

Продающая витрина 3 SKU с wow-визуалом. Старт на бесплатном статике, бэкенд — дома на Lenovo в Docker, потом свой домен и Cloudflare.

## Слои

```text
Browser
  └─ apps/web (Astro static HTML/CSS/JS)
       ├─ GitHub Pages  (фаза 1)
       └─ Cloudflare Pages + custom domain (фаза 2)
            │
            │ HTTPS POST /api/*  (фаза 2+)
            ▼
       Cloudflare Tunnel (cloudflared)  ← free CF
            ▼
       Lenovo host
         └─ docker compose
              ├─ api (Fastify) :3001
              ├─ postgres      :5432
              └─ (later) meilisearch / redis
```

## Почему так

| Решение | Зачем |
|---|---|
| Astro static | Быстро, дёшево, идеально под GH Pages / CF Pages; SEO для карточек товара |
| JSON-каталог + provider | Сейчас mock; позже тот же UI читает API без переписывания |
| Cart в localStorage | Работает без бэка на Pages; checkout шлёт заказ на API |
| Docker на Lenovo | Заказы/остатки/админка у вас; CF Tunnel вместо белого IP |
| CF free | DNS, SSL, Tunnel, защита; Pages как CDN витрины |

## Фазы

1. **Витрина-only** — 3 товара, корзина, форма заказа (Telegram/email fallback).
2. **API** — `POST /orders`, `GET /stock`, админ-простая таблица.
3. **Домен + CF** — Pages + Tunnel `api.titan…` → Lenovo.
4. **Оплата** — ЮKassa / CloudPayments webhook в API (когда готовы юр.данные).

## Best-practice референсы (open)

- [astro-njx-boutique](https://github.com/njbSaab/astro-njx-boutique) — static boutique, cart drawer, mock→commerce provider
- [astro-njx-muse](https://github.com/njbSaab/astro-njx-muse) — campaign hero, mega-menu, product cards
- Паттерн bagandwallet.ru — каталог-иконки, бренд-баннер, доверие, мобильный CTA

## Не копируем

Фото/названия Rework Gear и Aer — только как **референс форм-фактора**. SKU брендируем как TITANBAG.
