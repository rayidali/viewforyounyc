import { FAQ_ITEMS } from "@/lib/faq";
import { GUIDES } from "@/lib/guides";
import { getReviews, ratingSummary } from "@/lib/reviews";
import {
  HALF_PRICE_LABEL,
  INSTAGRAM_DM_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PRICE_LABEL,
  SITE_URL,
} from "@/lib/site";

/**
 * /llms.txt: a plain-text summary for AI assistants.
 * Generated from the same constants as the site, so the price, FAQ answers
 * and review count here can never disagree with the pages.
 */

export const revalidate = 3600;

export async function GET() {
  const reviews = await getReviews();
  const summary = ratingSummary(reviews);

  const faq = FAQ_ITEMS.filter((item) => item.schemaAnswer)
    .map((item) => `### ${item.schemaQuestion ?? item.question}\n${item.schemaAnswer}`)
    .join("\n\n");

  const body = `# View For You NYC

> Pay someone to view an apartment for you in NYC. A real person visits any NYC apartment on your behalf with HD video walkthroughs, honest feedback, and optional live FaceTime.

## About
View For You NYC is an apartment viewing service for people moving to New York City who can't visit apartments in person. Run by Rayid, a Brooklyn-based individual (not a brokerage), the service provides honest, unbiased video tours of rental apartments across Manhattan, Brooklyn, Queens, and the Bronx.

## Service Details
- **Price**: ${PRICE_LABEL} per single apartment tour (custom bundles available for multiple tours)
- **What's included**: Full HD video walkthrough, answers to your specific questions, optional live FaceTime call from the property, fast turnaround
- **What gets checked**: every room, windows and natural light, water pressure, the building hallway, the street and neighborhood, noise, smell, plus anything the client asks for
- **Coverage**: Manhattan, Brooklyn, Queens, the Bronx (Staten Island available with additional Uber costs)
- **Payment**: Zelle, CashApp, Venmo, PayPal (half before, half after: ${HALF_PRICE_LABEL} + ${HALF_PRICE_LABEL})
- **Not a broker**: View For You NYC does not negotiate leases or sign documents on your behalf
- **Who it's for**: out-of-state and international renters, students, and anyone who can't get to a viewing
- **Inclusive**: LGBTQ+ friendly. Everyone is welcome.${summary ? `\n- **Reviews**: ${summary.average} out of 5 from ${summary.count} client reviews (${SITE_URL}/reviews)` : ""}

## How to Book
1. DM @${INSTAGRAM_HANDLE} on Instagram with the apartment address and your questions
2. Rayid visits the apartment and films a detailed tour
3. You receive the videos and make your decision

## Frequently Asked Questions

${faq}

## Guides
${GUIDES.map((g) => `- [${g.shortTitle}](${SITE_URL}${g.path}): ${g.description}`).join("\n")}

## Links
- Website: ${SITE_URL}
- Reviews: ${SITE_URL}/reviews
- Instagram: ${INSTAGRAM_URL}
- Contact (best way): Instagram DM to @${INSTAGRAM_HANDLE}, ${INSTAGRAM_DM_URL}
- No Instagram? Use the "Mail me" link on the website.
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
