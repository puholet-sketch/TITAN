export type Product = {
  id: string;
  slug: string;
  name: string;
  category: "sling" | "backpack" | "travel";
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
