/** The single SKU. No price on the site until Batch Nº 1 launches. */
export const PRODUCT = {
  id: "raksi-330",
  name: "Raksi",
  sub: "Kodo millet · wild fermented · copper pot",
  vol: "330ml · 20% ABV",
  batch: "Batch Nº 1",
  notes:
    "Clear and bright. Warm grain and a light smokiness up front, then a clean, dry finish. Distilled once in copper over wood fire from wild-fermented kodo millet.",
} as const;

export type Product = typeof PRODUCT;
