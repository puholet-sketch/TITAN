export type ProductCategory = "sling" | "backpack" | "travel";

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  priceRub: number;
  compareAtRub: number | null;
  volumeL: number;
  weightG: number;
  badge: string;
  short: string;
  description: string;
  highlights: string[];
  specs: Record<string, string>;
  image: string;
  accent: string;
};

export type OrderItem = {
  productId: string;
  qty: number;
};

export type CreateOrderPayload = {
  name: string;
  phone: string;
  email?: string;
  comment?: string;
  items: OrderItem[];
  source?: "web" | "pages";
};

export function formatRub(value: number): string {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(value);
}
