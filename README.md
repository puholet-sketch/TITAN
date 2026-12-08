# TITANBAG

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

## API (Lenovo + Cloudflare)

Прод-API **не** поднимать на ASUS. Паттерн как у СамоСтрой:

- Docker на Lenovo (`sa@192.168.1.39`, каталог `~/titan`, порт **3001**)
- Публичный HTTPS: **https://api-titan.vzapare.ru** (named CF tunnel)
- С ASUS: `pwsh deploy/sync-to-lenovo.ps1` (нужен LAN SSH)

Локальная разработка API:

```bash
cp apps/api/.env.example apps/api/.env   # shopId + secret ЮKassa
cd apps/api && npm install && npm run dev
```

Подробности: `deploy/README.md` · оплата: `docs/payments-yookassa.md`

## Ассортимент v1

| SKU | Роль |
|---|---|
| Orbit Sling 6L | городской слинг |
| Commute Pack 20L | ежедневный рюкзак |
| Transit Pack 28L | travel / carry-on |

Референсы форм-фактора: Rework Toshi Sling/Pack, Aer Travel Pack 3 Small — брендинг и контент TITANBAG собственные.
