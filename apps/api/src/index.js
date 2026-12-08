import Fastify from "fastify";
import cors from "@fastify/cors";
import { z } from "zod";

const app = Fastify({ logger: true });
const port = Number(process.env.PORT || 3001);
const orders = [];

await app.register(cors, {
  origin: true,
});

app.get("/health", async () => ({ ok: true, service: "titan-api" }));

app.get("/stock", async () => ({
  items: [
    { productId: "orbit-sling-6l", qty: 12 },
    { productId: "commute-pack-20l", qty: 8 },
    { productId: "transit-pack-28l", qty: 5 },
  ],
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
  const order = {
    id: `ord_${Date.now()}`,
    ...parsed.data,
    status: "new",
    createdAt: new Date().toISOString(),
  };
  orders.unshift(order);
  // Phase 2+: insert into Postgres; notify Telegram
  return { ok: true, orderId: order.id };
});

app.get("/orders", async () => ({ orders }));

app.listen({ port, host: "0.0.0.0" }).catch((err) => {
  app.log.error(err);
  process.exit(1);
});
