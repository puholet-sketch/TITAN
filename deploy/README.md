# TITANBAG API — Lenovo + Cloudflare

Витрина на GitHub Pages не должна ходить в Docker на ASUS. API живёт на **Lenovo** (как СамоСтрой), публичный HTTPS — named Cloudflare Tunnel на домене `vzapare.ru`.

| | |
|---|---|
| Хост | Lenovo V15-IIL (`i5lenovo`), пользователь `sa` |
| LAN | `192.168.1.39` · SSH key `%USERPROFILE%\.ssh\id_samostroy_lenovo` · override `TITAN_LENOVO_HOST` |
| VPN caveat | **AmneziaVPN** на ASUS часто крадёт маршрут `192.168.1.0/24` → IPv4 SSH/RDP к Lenovo «пропадает», при этом публичный `https://api.vzapare.ru/health` и IPv6 LL (`fe80::6e94:66ff:fe69:2e1d%<ifindex>`) остаются живы. Отключите VPN или задайте `$env:TITAN_LENOVO_HOST` — `sync-to-lenovo.ps1` сам падает на IPv6 LL. |
| Репо на диске | `/home/sa/titan` |
| API | `http://127.0.0.1:3001` (порт **не** 8787 — тот занят СамоСтрой) |
| Health | `GET /health` → `{"ok":true,"service":"titan-api",…}` |
| Публичный URL | **https://api-titan.vzapare.ru** |
| UI | https://puholet-sketch.github.io/TITAN/ |
| Туннель | тот же named `samostroy` / `ab87fe84-…` → ingress `api-titan.vzapare.ru` → `:3001` |

## Архитектура

```text
[GitHub Pages — Astro]
        │  PUBLIC_API_URL / optional public/api-config.json
        ▼
[https://api-titan.vzapare.ru] ──CF tunnel──► [Lenovo :3001 titan-api]
        │
        └── ЮKassa (если YOOKASSA_* в apps/api/.env)
```

СамоСтрой на том же хосте: `api.vzapare.ru` → `:8787`. Не смешивать порты и `.env`.

## С ASUS: синхронизация и подъём (когда LAN SSH жив)

```powershell
cd D:\projects\TITAN
.\deploy\sync-to-lenovo.ps1
# или вручную:
# tar ... | ssh sa@192.168.1.39 "mkdir -p ~/titan && cd ~/titan && tar xf -"
# ssh ... "cd ~/titan && docker compose -f deploy/docker-compose.yml up -d --build"
```

Проверка:

```powershell
ssh -i $env:USERPROFILE\.ssh\id_samostroy_lenovo sa@192.168.1.39 "curl -s http://127.0.0.1:3001/health"
Invoke-RestMethod https://api-titan.vzapare.ru/health
```

Секрет Pages:

```powershell
gh secret set PUBLIC_API_URL --repo puholet-sketch/TITAN --body "https://api-titan.vzapare.ru"
gh workflow run "Deploy GitHub Pages" --repo puholet-sketch/TITAN
```

## Cloudflare (уже настроено в аккаунте)

| | |
|---|---|
| Account | `0d00d169f3cd37ff6d03bfd6e2803b05` |
| Named tunnel | `samostroy` / `ab87fe84-9ecf-4e30-9d72-239959d7eb3e` |
| Ingress | `api.vzapare.ru` → `:8787`; **`api-titan.vzapare.ru` → `:3001`** |
| DNS | CNAME `api-titan` → `<tunnel-id>.cfargotunnel.com` (proxied) |

Отдельный connector для TITANBAG **не нужен**: тот же `cloudflared` на Lenovo (`samostroy-tunnel`) раздаёт оба hostname. После `docker compose up` API на `:3001` публичный URL оживает без нового systemd unit.

Если когда‑нибудь понадобится отдельный tunnel `titan` — токен только в `~/.config/titan/cloudflared.env`, не в git.

## ЮKassa

Без ключей `/health` отвечает `yookassa:false`, оплата → 503.

На сервере в `~/titan/apps/api/.env` (или env compose):

```env
YOOKASSA_SHOP_ID=...
YOOKASSA_SECRET_KEY=...
```

Webhook в кабинете: `https://api-titan.vzapare.ru/webhooks/yookassa`

## ASUS: чего здесь не делать

- Не поднимать `titan-api` в Docker на ASUS.
- Не гонять локальный quick tunnel (`*.trycloudflare.com`) для прод-оплаты.
- `deploy/start-api.ps1` / `sync-to-lenovo.ps1` — обёртки **через SSH на Lenovo**, не локальный compose.
