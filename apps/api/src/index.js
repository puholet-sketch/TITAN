import Fastify from "fastify";
import cors from "@fastify/cors";
import { z } from "zod";
import { calcTotal, PRODUCTS } from "./catalog.js";
import { createPayment, yookassaConfigured } from "./yookassa.js";

const app = Fastify({ logger: true });
const port = Number(process.env.PORT || 3001);
const siteUrl = (process.env.PUBLIC_SITE_URL || "https://puholet-sketch.github.io/TITAN").replace(/\/$/, "");
const orders = new Map();

await app.register(cors, { origin: true });

app.get("/health", async () => ({
  ok: true,
  service: "titan-api",
  yookassa: yookassaConfigured(),
}));

app.get("/stock", async () => ({
  items: Object.keys(PRODUCTS).map((productId) => ({
    productId,
    qty: productId === "orbit-sling-6l" ? 12 : productId === "commute-pack-20l" ? 8 : 5,
  })),
}));

const OrderSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(5),
  email: z.string().email().optional().or(z.literal("")),
  comment: z.string().optional(),
  items: z
    .array(
      z.object({
        productId: z.string(),
        qty: z.number().int().positive(),
      }),
    )
    .min(1),
  source: z.enum(["web", "pages"]).optional(),
});

app.post("/orders", async (req, reply) => {
  const parsed = OrderSchema.safeParse(req.body);
  if (!parsed.success) {
    return reply.code(400).send({ error: "invalid_payload", details: parsed.error.flatten() });
  }

  let priced;
  try {
    priced = calcTotal(parsed.data.items);
  } catch (e) {
    return reply.code(400).send({ error: e.message });
  }

  if (!yookassaConfigured()) {
    return reply.code(503).send({
      error: "yookassa_not_configured",
      message: "Задайте YOOKASSA_SHOP_ID и YOOKASSA_SECRET_KEY на API.",
    });
  }

  const orderId = `ord_${Date.now()}`;
  const description = `TITANBAG ${priced.lines.map((l) => `${l.name}×${l.qty}`).join(", ")}`;
  const returnUrl = `${siteUrl}/order/success/?orderId=${encodeURIComponent(orderId)}`;

  let payment;
  try {
    payment = await createPayment({
      amountRub: priced.total,
      description,
      returnUrl,
      orderId,
      customerEmail: parsed.data.email || undefined,
      customerPhone: parsed.data.phone,
      lines: priced.lines,
    });
  } catch (e) {
    req.log.error({ err: e, details: e.details }, "yookassa create failed");
    return reply.code(502).send({ error: "payment_create_failed", details: e.details || null });
  }

  const order = {
    id: orderId,
    ...parsed.data,
    lines: priced.lines,
    totalRub: priced.total,
    status: "pending_payment",
    paymentId: payment.id,
    confirmationUrl: payment.confirmation?.confirmation_url || null,
    createdAt: new Date().toISOString(),
  };
  orders.set(orderId, order);

  return {
    ok: true,
    orderId,
    totalRub: priced.total,
    confirmationUrl: order.confirmationUrl,
  };
});

app.get("/orders/:id", async (req, reply) => {
  const order = orders.get(req.params.id);
  if (!order) return reply.code(404).send({ error: "not_found" });
  return {
    id: order.id,
    status: order.status,
    totalRub: order.totalRub,
    createdAt: order.createdAt,
  };
});

app.get("/orders", async () => ({
  orders: [...orders.values()].map((o) => ({
    id: o.id,
    status: o.status,
    totalRub: o.totalRub,
    createdAt: o.createdAt,
    name: o.name,
    phone: o.phone,
  })),
}));

/** YooKassa HTTP notifications */
app.post("/webhooks/yookassa", async (req) => {
  const event = req.body || {};
  const payment = event.object;
  const orderId = payment?.metadata?.orderId;
  if (orderId && orders.has(orderId)) {
    const order = orders.get(orderId);
    if (payment.status === "succeeded") order.status = "paid";
    else if (payment.status === "canceled") order.status = "canceled";
    else if (payment.status === "waiting_for_capture") order.status = "waiting_capture";
    else order.status = payment.status || order.status;
    order.paymentStatus = payment.status;
    order.updatedAt = new Date().toISOString();
    orders.set(orderId, order);
  }
  return { ok: true };
});

app.listen({ port, host: "0.0.0.0" }).catch((err) => {
  app.log.error(err);
  process.exit(1);
});
