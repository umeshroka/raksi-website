/**
 * `product` is the real RAKSI bottle. `marcha` is RAKSI's own drawn
 * illustration. `millet`, `still`, and `valley` are real, licensed
 * photography of the right subject (not RAKSI's own) — see CREDITS.md for
 * source, author, and license. `hero` is still a
 * generic Unsplash placeholder, kept deliberately (see Hero.tsx).
 *
 * TODO(launch): replace `hero` with RAKSI's own photography, and the three
 * CREDITS.md entries if better photos turn up. Required crops are listed in
 * design_handoff_raksi_website/README.md.
 */
export const PHOTOS = {
  hero: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600&q=80",
  millet: "/images/kodo-millet-field.jpg",
  marcha: "/images/marcha-illustration.png",
  still: "/images/copper-still-nagarkot.jpg",
  valley: "/images/myagdi-terraces-ghara.jpg",
  product: "/images/raksi-bottle.png",
} as const;

export type PhotoId = keyof typeof PHOTOS;

export const fallbackFor = (id: PhotoId) =>
  `https://picsum.photos/seed/raksi-${id}/1400/1000`;
