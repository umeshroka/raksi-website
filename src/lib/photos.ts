/**
 * Four of these are real, licensed photography of the right subject (not
 * RAKSI's own product/farm) — see CREDITS.md for source, author, and license.
 * Hero, bottle, and product are still generic Unsplash placeholders.
 *
 * TODO(launch): replace every entry with RAKSI's own photography and delete
 * the `caption` placeholder chips at the call sites. Required crops are
 * listed in design_handoff_raksi_website/README.md.
 */
export const PHOTOS = {
  hero: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600&q=80",
  bottle:
    "https://images.unsplash.com/photo-1608885898957-a559228e8749?w=1200&q=80",
  millet: "/images/kodo-millet-field.jpg",
  marcha: "/images/marcha-starter.jpg",
  still: "/images/copper-still-nagarkot.jpg",
  valley: "/images/myagdi-terraces-ghara.jpg",
  product:
    "https://images.unsplash.com/photo-1608885898957-a559228e8749?w=1400&q=80",
} as const;

export type PhotoId = keyof typeof PHOTOS;

export const fallbackFor = (id: PhotoId) =>
  `https://picsum.photos/seed/raksi-${id}/1400/1000`;
