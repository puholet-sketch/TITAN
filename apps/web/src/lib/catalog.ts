import catalog from "../data/catalog.json";
import type { Product } from "./types";

export const brand = catalog.brand;

const base = import.meta.env.BASE_URL;

export const products = (catalog.products as Product[]).map((p) => ({
  ...p,
  image: `${base}${p.image.replace(/^\//, "")}`,
}));

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function formatRub(value: number): string {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(value);
}
