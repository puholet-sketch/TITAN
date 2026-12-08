function authHeader() {
  const shopId = process.env.YOOKASSA_SHOP_ID;
  const secret = process.env.YOOKASSA_SECRET_KEY;
  if (!shopId || !secret) {
    throw new Error("yookassa_not_configured");
  }
  return `Basic ${Buffer.from(`${shopId}:${secret}`).toString("base64")}`;
}

export function yookassaConfigured() {
  return Boolean(process.env.YOOKASSA_SHOP_ID && process.env.YOOKASSA_SECRET_KEY);
}

/**
 * Create a redirect payment in YooKassa.
 * @see https://yookassa.ru/developers/api#create_payment
 */
export async function createPayment({
  amountRub,
  description,
  returnUrl,
  orderId,
  customerEmail,
  customerPhone,
  lines = [],
}) {
  const value = Number(amountRub).toFixed(2);
  const body = {
    amount: { value, currency: "RUB" },
    capture: true,
    confirmation: {
      type: "redirect",
      return_url: returnUrl,
    },
    description: description.slice(0, 128),
    metadata: { orderId },
  };

  const sendReceipt = process.env.YOOKASSA_SEND_RECEIPT === "1";
  if (sendReceipt && lines.length && (customerEmail || customerPhone)) {
    body.receipt = {
      customer: {
        ...(customerEmail ? { email: customerEmail } : {}),
        ...(customerPhone ? { phone: customerPhone.replace(/\D/g, "") } : {}),
      },
      items: lines.map((line) => ({
        description: String(line.name).slice(0, 128),
        quantity: Number(line.qty).toFixed(2),
        amount: {
          value: Number(line.priceRub).toFixed(2),
          currency: "RUB",
        },
        vat_code: Number(process.env.YOOKASSA_VAT_CODE || 1),
        payment_mode: "full_payment",
        payment_subject: "commodity",
      })),
    };
  }

  const res = await fetch("https://api.yookassa.ru/v3/payments", {
    method: "POST",
    headers: {
      Authorization: authHeader(),
      "Content-Type": "application/json",
      "Idempotence-Key": crypto.randomUUID(),
    },
    body: JSON.stringify(body),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error("yookassa_create_failed");
    err.status = res.status;
    err.details = data;
    throw err;
  }
  return data;
}
