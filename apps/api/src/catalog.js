/** Prices must match apps/web/src/data/catalog.json */
export const PRODUCTS = {
  "orbit-sling-6l": { name: "Orbit Sling 6L", priceRub: 12990 },
  "commute-pack-20l": { name: "Commute Pack 20L", priceRub: 24990 },
  "transit-pack-28l": { name: "Transit Pack 28L", priceRub: 29990 },
};

export function calcTotal(items) {
  let total = 0;
  const lines = [];
  for (const item of items) {
    const product = PRODUCTS[item.productId];
    if (!product) throw new Error(`unknown_product:${item.productId}`);
    const lineTotal = product.priceRub * item.qty;
    total += lineTotal;
    lines.push({
      productId: item.productId,
      name: product.name,
      qty: item.qty,
      priceRub: product.priceRub,
      lineTotal,
    });
  }
  return { total, lines };
}
