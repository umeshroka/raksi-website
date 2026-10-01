/**
 * Canonical site URL. Set NEXT_PUBLIC_SITE_URL once there's a real domain —
 * used for metadataBase, canonical links, sitemap.xml, and robots.txt.
 * Falls back to localhost so dev/build never breaks without it.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "http://localhost:3000";

export const SITE_NAME = "RAKSI";
