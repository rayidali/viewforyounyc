/**
 * Single source of truth for facts that show up in more than one place
 * (page copy, metadata, JSON-LD, llms.txt). Change the price here.
 */

// The site is served from the www host (the bare domain redirects to it),
// so every canonical / sitemap / schema URL uses www as well.
export const SITE_URL = "https://www.viewforyounyc.com";
export const SITE_NAME = "View For You NYC";

export const PRICE = 60;
export const PRICE_LABEL = `$${PRICE}`;
export const HALF_PRICE_LABEL = `$${PRICE / 2}`;

export const OWNER_NAME = "Rayid";
export const INSTAGRAM_HANDLE = "justrayid";
export const INSTAGRAM_URL = "https://instagram.com/justrayid";
export const INSTAGRAM_DM_URL = "https://ig.me/m/justrayid";
export const LINKEDIN_URL = "https://linkedin.com/in/rayidali";
export const TIKTOK_URL = "https://www.tiktok.com/@viewforyounyc";
export const EMAIL = "rayidali3@gmail.com";

export const BOROUGHS = ["Manhattan", "Brooklyn", "Queens", "The Bronx"] as const;
export const PAYMENT_METHODS = ["Zelle", "CashApp", "Venmo", "PayPal"] as const;

/** Pre-filled email so people who don't use Instagram only have to fill in the blanks. */
export const BOOKING_MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "Apartment tour request"
)}&body=${encodeURIComponent(
  [
    "Hi Rayid,",
    "",
    "I'd like you to view an apartment for me.",
    "",
    "Apartment address or listing link: ",
    "When it can be seen: ",
    "Things I want you to check: ",
    "Video only, or FaceTime too: ",
    "",
    "Thanks!",
  ].join("\n")
)}`;

export const DEFAULT_TITLE = "View For You NYC | Pay Someone to View an Apartment for You in NYC";
export const DEFAULT_DESCRIPTION = `Pay someone to view an apartment for you in NYC. View For You NYC sends a real person to tour any NYC apartment on your behalf with HD video walkthroughs, honest reviews, and optional FaceTime. Perfect for out-of-state renters. ${PRICE_LABEL} per tour.`;
