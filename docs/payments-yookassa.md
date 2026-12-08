# ЮKassa — как включить оплату

1. Зарегистрируйте магазин на [yookassa.ru](https://yookassa.ru/) (тест или бой).
2. Скопируйте `shopId` и секретный ключ в `apps/api/.env`:

```env
YOOKASSA_SHOP_ID=...
YOOKASSA_SECRET_KEY=...
PUBLIC_SITE_URL=https://puholet-sketch.github.io/TITAN
# YOOKASSA_SEND_RECEIPT=1   # если подключена онлайн-касса
```

3. Поднимите API на Lenovo:

```bash
cd deploy
docker compose up -d --build
```

4. Откройте API наружу (Cloudflare Tunnel) → например `https://api.yourdomain.ru`.
5. В ЮKassa укажите HTTP-уведомления: `https://api.yourdomain.ru/webhooks/yookassa`.
6. В GitHub → Settings → Secrets → Actions добавьте `PUBLIC_API_URL=https://api.yourdomain.ru`.
7. Redeploy Pages (push в `master` или `workflow_dispatch`).

Витрина: кнопка «Перейти к оплате» → `POST /orders` → redirect на `confirmation_url` ЮKassa → возврат на `/order/success/`.
