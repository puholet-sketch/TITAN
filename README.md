# TITAN

Премиум-витрина городского carry (слинг / daily pack / travel pack).

## Структура

```text
apps/web      Astro + Tailwind — статическая витрина (GH Pages → CF)
apps/api      Fastify API заказов/остатков (Docker на Lenovo)
packages/shared  Общие типы
deploy        docker-compose + заметки по CF Tunnel
docs          архитектура и бриф ассортимента
```

## Быстрый старт витрины

```bash
cd apps/web
npm install
npm run dev
```

## API (локально / Docker)

```bash
cd apps/api && npm install && npm run dev
# или
cd deploy && docker compose up -d --build
```

## Ассортимент v1

| SKU | Роль |
|---|---|
| Orbit Sling 6L | городской слинг |
| Commute Pack 20L | ежедневный рюкзак |
| Transit Pack 28L | travel / carry-on |

Референсы форм-фактора: Rework Toshi Sling/Pack, Aer Travel Pack 3 Small — брендинг и контент TITAN собственные.
