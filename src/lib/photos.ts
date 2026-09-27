/**
 * TODO(launch): replace every entry with real photography and delete the
 * `caption` placeholder chips at the call sites. Required crops are listed in
 * design_handoff_raksi_website/README.md.
 */
export const PHOTOS = {
  hero: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600&q=80",
  bottle:
    "https://images.unsplash.com/photo-1608885898957-a559228e8749?w=1200&q=80",
  millet:
    "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=1200&q=80",
  marcha:
    "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1200&q=80",
  still:
    "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=1200&q=80",
  valley:
    "https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=2000&q=80",
  product:
    "https://images.unsplash.com/photo-1608885898957-a559228e8749?w=1400&q=80",
} as const;

export type PhotoId = keyof typeof PHOTOS;

export const fallbackFor = (id: PhotoId) =>
  `https://picsum.photos/seed/raksi-${id}/1400/1000`;
