/** Site-wide constants. Everything environment-specific comes from env vars (see .env.example). */
export const SITE_URL = "https://funsmilelab.com";
export const SITE_HOST = "funsmilelab.com";
export const BRAND = "FunSmile";
export const CONTACT_EMAIL = "hello@funsmilelab.com";

export const LAUNCH_YEAR = 2027;
export const PUMP_VOLUME = "60ml";
export const NET_QUANTITY = "60g | 2.1 oz";

/**
 * Flip to true only when real, dated lab reports are on the lab tests pages.
 * While false: the lab tests pages are noindex, left out of the sitemaps and not linked
 * from the footer, and no "lab tested" wording appears anywhere on the site.
 */
export const LAB_REPORTS_READY = false;

/** True only for the production deployment (Vercel sets VERCEL_ENV). Previews and local builds are noindex. */
export const IS_PRODUCTION = process.env.VERCEL_ENV === "production";

export const abs = (path: string) => (path === "/" ? SITE_URL + "/" : SITE_URL + path);
