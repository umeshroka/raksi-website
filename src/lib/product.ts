/** The single SKU. TODO(launch): confirm price, volume/ABV, and batch number. */
export const PRODUCT = {
  id: "raksi-750",
  name: "Raksi",
  sub: "Kodo millet · wild fermented · copper pot",
  price: 64,
  vol: "750ml · 42% ABV",
  batch: "Batch Nº 48",
  notes:
    "Clear and bright. Warm grain and a light smokiness up front, then a clean, dry finish. Distilled once in copper over wood fire from wild-fermented kodo millet.",
} as const;

export type Product = typeof PRODUCT;

export const formatPrice = (n: number) => `$${n.toFixed(0)}`;
