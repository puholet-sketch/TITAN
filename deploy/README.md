# Lenovo + Cloudflare — как держать оплату живой

Сообщение на checkout про `PUBLIC_API_URL` значит: витрина на GitHub Pages не знает, куда слать заказ. Нужен публичный HTTPS к API на этой Lenovo.

## Уже поднято локально

```powershell
# 1) API в Docker
cd D:\projects\TITAN\deploy
.\start-api.ps1

# 2) Cloudflare quick tunnel (оставить окно открытым)
.\start-tunnel.ps1
```

Скопируйте URL вида `https://….trycloudflare.com` и:

```powershell
gh secret set PUBLIC_API_URL --repo puholet-sketch/TITAN --body "https://YOUR-SUBDOMAIN.trycloudflare.com"
gh workflow run "Deploy GitHub Pages" --repo puholet-sketch/TITAN
```

Проверка: `curl https://YOUR-SUBDOMAIN.trycloudflare.com/health`

## Важно про quick tunnel

- Бесплатно, **без домена**
- URL **меняется** при каждом перезапуске `cloudflared`
- Процесс должен **работать постоянно**, пока нужна оплата с сайта
- Для продакшена: named tunnel + свой домен в Cloudflare (free plan)

## ЮKassa

Без ключей `/health` отвечает `yookassa:false`, оплата вернёт 503.

Впишите в `apps/api/.env`:

```env
YOOKASSA_SHOP_ID=...
YOOKASSA_SECRET_KEY=...
```

Затем: `docker compose up -d --build` из этой папки.

В кабинете ЮKassa webhook: `https://YOUR-API-HOST/webhooks/yookassa`
