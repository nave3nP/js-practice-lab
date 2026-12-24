export const siteName = "JS Practice Lab";

export const siteDescription =
  "100 original JavaScript exercises with an in-browser editor, 559 automated tests, progressive hints and explained solutions. Every exercise unlocked, no sign-up needed.";

export const authorName = "Naveen Pramuditha";
export const authorUrl = "https://naveenpramuditha.com";

/**
 * Canonical site URL used for metadata, Open Graph, sitemap and robots.
 * Set NEXT_PUBLIC_SITE_URL in your deployment environment once the real
 * domain is live; the app runs fine with no env vars at all.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://js.naveenpramuditha.com";
