---
project: TITAN
v: 4
---

# TITAN

Премиум-витрина городских рюкзаков / слингов (EDC), референс UX: bagandwallet.ru.
Ассортимент старта: 3 SKU (слинг ~6L, городской рюкзак ~20L, travel pack ~28L).

## Канон

- Витрина: **Astro 5 static** → GitHub Pages (`puholet-sketch.github.io/TITAN`).
- Бэк: **Docker на Lenovo** `:3001` (`~/titan`); публично **https://api-titan.vzapare.ru** (тот же CF named tunnel, что СамоСтрой).
- ASUS только sync/SSH; локальный titan Docker / quick tunnel — не использовать.
- Каталог: JSON/shared-пакет; провайдер commerce сменный (mock → own API).
- Бренд/копирайт TITAN — не клонировать чужие бренды/фото как свои.

## Lenovo (связь с ASUS)

- SSH: `sa@192.168.1.39`, ключ `%USERPROFILE%\.ssh\id_samostroy_lenovo` (alias `ssh lenovo`).
- Шпаргалка: `deploy/lenovo-access.md` · runbook СамоСтрой: `D:\projects\samostroy\docs\modules\lenovo-server.md`.
- CF `api.vzapare.ru` может быть ok при мёртвом LAN SSH — тогда разбудить ноут / починить Wi‑Fi, не «изобретать» другой хост.

## Стек

`apps/web` Astro + Tailwind · `apps/api` Node/Fastify · `deploy/docker-compose` · `packages/shared`
