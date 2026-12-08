import Link from "next/link";
import GuideShell, { guideMetadata } from "@/components/guide";
import { CHECKLIST_GUIDE, OUT_OF_STATE_GUIDE } from "@/lib/guides";
import { HALF_PRICE_LABEL, PRICE_LABEL } from "@/lib/site";

export const metadata = guideMetadata(OUT_OF_STATE_GUIDE);

export default function OutOfStatePage() {
  return (
    <GuideShell
      guide={OUT_OF_STATE_GUIDE}
      tag="Free guide"
      heading={
        <>
          How to rent an NYC apartment <span className="text-mustard">from out of state</span>
        </>
      }
      lede={
        <>
          <p>
            You found a place online. You live in another state, or another country. You can&apos;t fly to New York for every listing. Here is how to do it safely, step by step, without renting an apartment sight unseen.
          </p>
        </>
      }
    >
      <h2>The short version</h2>
      <ol>
        <li>Get your paperwork ready before you start looking.</li>
        <li>Know what you can and cannot be charged.</li>
        <li>Check the building online. It takes five minutes and it&apos;s free.</li>
        <li>Get a real person to see the apartment in person. Never skip this step.</li>
        <li>Watch out for the usual scam signs.</li>
        <li>Apply fast once you&apos;re sure.</li>
      </ol>

      <h2>1. Get your paperwork ready first</h2>
      <p>Apartments in New York can go quickly. If you love one, you want to be able to apply the same day. Have these saved as PDFs:</p>
      <ul>
        <li>Photo ID</li>
        <li>A job offer letter or proof of income</li>
        <li>Recent pay stubs and bank statements</li>
        <li>Your most recent tax return</li>
        <li>A guarantor&apos;s details, if your income alone won&apos;t qualify</li>
      </ul>
      <p>Many NYC landlords want your yearly income to be around 40 times the monthly rent. Ask each listing what they require, because it varies.</p>

      <h2>2. Know what you can be charged</h2>
      <ul>
        <li>
          <strong>Application fee:</strong> capped at $20 in New York State.
        </li>
        <li>
          <strong>Security deposit:</strong> capped at one month&apos;s rent.
        </li>
        <li>
          <strong>Broker fee:</strong> since June 11, 2025, a broker hired by the landlord cannot charge you their fee. You only pay a broker if you hired one yourself.
        </li>
      </ul>
      <p>
        You can read the rules at the source: the{" "}
        <a href="https://ag.ny.gov/publications/residential-tenants-rights-guide" target="_blank" rel="noopener noreferrer">
          New York Attorney General&apos;s tenants&apos; rights guide
        </a>{" "}
        and the city&apos;s{" "}
        <a href="https://www.nyc.gov/site/dca/about/FAQ-Broker-Fees.page" target="_blank" rel="noopener noreferrer">
          FARE Act page
        </a>
        . This is general information, not legal advice.
      </p>

      <h2>3. Check the building online</h2>
      <ul>
        <li>
          Search the address on{" "}
          <a href="https://hpdonline.nyc.gov/hpdonline/" target="_blank" rel="noopener noreferrer">
            HPD Online
          </a>{" "}
          for open violations, complaints and bed bug filings.
        </li>
        <li>Look at the street on Street View. See what is next door and below the apartment.</li>
        <li>Check how far the subway really is, on foot.</li>
        <li>Search the address with the word &quot;reviews&quot; and see what past tenants say.</li>
      </ul>

      <h2>4. Get someone to see it in person</h2>
      <p>This is the step that protects you. Photos can be old, edited, or from a different unit. You have three options:</p>
      <h3>Ask a friend or family member in New York</h3>
      <p>Free, and they know you. The downside: they may not know what to look for, and it&apos;s a big favor to ask more than once.</p>
      <h3>Ask the agent for a live video tour</h3>
      <p>
        Worth asking. But remember the agent&apos;s job is to rent the apartment, so you&apos;ll be shown the best angles. Many are also too busy at open houses to video call every renter.
      </p>
      <h3>Hire someone neutral to go for you</h3>
      <p>
        That&apos;s what I do at <Link href="/">View For You NYC</Link>. I go to the apartment, film a detailed video tour, answer your questions, and can FaceTime you live from inside. I work for you, not for the landlord, so you hear what I actually see. It costs {PRICE_LABEL} per apartment: {HALF_PRICE_LABEL} before I go and {HALF_PRICE_LABEL} after.
      </p>
      <p>
        Whoever goes for you, give them a list. Here is my{" "}
        <Link href={CHECKLIST_GUIDE.path}>NYC apartment viewing checklist</Link>: the building, every room, water pressure, noise, smell and the block.
      </p>

      <h2>5. Watch out for scams</h2>
      <p>People renting from far away are the easiest targets. Slow down if you see any of these:</p>
      <ul className="flags">
        <li>You are asked for a deposit before anyone has been inside the apartment.</li>
        <li>The rent is far below everything else nearby.</li>
        <li>The &quot;owner&quot; is away, cannot show it, and will mail you the keys.</li>
        <li>You are pushed to pay today by wire transfer, gift card or crypto.</li>
        <li>Nobody can open the actual unit for a viewing.</li>
      </ul>
      <p className="note">Simple rule: no viewing, no money.</p>

      <h2>6. Apply and sign</h2>
      <ul>
        <li>Apply the same day if the viewing goes well.</li>
        <li>Read the whole lease, including any extra pages at the end, before you sign.</li>
        <li>Get the move-in date, the total cost and how you get the keys in writing.</li>
        <li>Pay the first month and deposit only after you have a signed lease.</li>
      </ul>

      <h2>When should you start looking?</h2>
      <p>
        Most NYC listings show up about a month before the move-in date, so starting three to five weeks ahead is normal. Summer is the busiest season, with students and new graduates all moving at once, so for an August or September move it helps to have your paperwork ready by early July. Winter is quieter, and you may find landlords more open to negotiating.
      </p>

      <h2>Common questions</h2>
      <h3>Can I rent an NYC apartment without seeing it in person?</h3>
      <p>Yes. Leases can be signed online and plenty of people do it. Just make sure a real person you trust has been inside the exact unit first.</p>
      <h3>Is a video from the landlord enough?</h3>
      <p>It&apos;s better than photos. But it&apos;s made by the person trying to rent the apartment. A live video call, where you choose what to look at, tells you much more.</p>
      <h3>How much does it cost to have someone view an apartment for me?</h3>
      <p>
        With View For You NYC it&apos;s {PRICE_LABEL} per apartment, including the video tour, your questions answered and an optional FaceTime call. <Link href="/#pricing">See pricing</Link>.
      </p>
    </GuideShell>
  );
}
