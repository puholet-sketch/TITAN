---
project: TITANBAG
v: 4
---

# TITANBAG

Премиум-витрина городских рюкзаков / слингов (EDC), референс UX: bagandwallet.ru.
Ассортимент старта: 3 SKU (слинг ~6L, городской рюкзак ~20L, travel pack ~28L).

## Канон

- Витрина: **Astro 5 static** → GitHub Pages (`puholet-sketch.github.io/TITAN`).
- Бэк: **Docker на Lenovo** `:3001` (`~/titan`); публично **https://api-titan.vzapare.ru** (тот же CF named tunnel, что СамоСтрой).
- ASUS только sync/SSH; локальный titan Docker / quick tunnel — не использовать.
- Каталог: JSON/shared-пакет; провайдер commerce сменный (mock → own API).
- Бренд/копирайт TITANBAG — не клонировать чужие бренды/фото как свои.

## Lenovo (связь с ASUS)

- SSH: `sa@192.168.1.39`, ключ `%USERPROFILE%\.ssh\id_samostroy_lenovo` (alias `ssh lenovo`).
- Если Amnezia на ASUS «съела» `192.168.1.0/24` → IPv4 timeout; обход IPv6 LL `fe80::6e94:66ff:fe69:2e1d%<wifiIf>` (см. `deploy/sync-to-lenovo.ps1`).
- Шпаргалка: `deploy/lenovo-access.md` · runbook: `D:\projects\samostroy\docs\modules\lenovo-server.md`.

## Стек

`apps/web` Astro + Tailwind · `apps/api` Node/Fastify · `deploy/docker-compose` · `packages/shared`
