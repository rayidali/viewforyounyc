import Link from "next/link";
import GuideShell, { guideMetadata } from "@/components/guide";
import { CHECKLIST_GUIDE, OUT_OF_STATE_GUIDE } from "@/lib/guides";
import { PRICE_LABEL } from "@/lib/site";

export const metadata = guideMetadata(CHECKLIST_GUIDE);

export default function ChecklistPage() {
  return (
    <GuideShell
      guide={CHECKLIST_GUIDE}
      tag="Free checklist"
      heading={
        <>
          NYC apartment <span className="text-mustard">viewing checklist</span>
        </>
      }
      lede={
        <>
          <p>
            Listing photos only show the good angles. This is what is worth checking when you (or someone you send) walk through an apartment in New York City, in the order you&apos;ll come across it.
          </p>
          <p className="mt-3">
            Use it yourself, send it to a friend who is going for you, or tell me which parts matter to you and I&apos;ll check them on a{" "}
            <Link href="/" className="link">
              {PRICE_LABEL} video tour
            </Link>
            .
          </p>
        </>
      }
    >
      <h2>Before the viewing (5 minutes at home)</h2>
      <ul>
        <li>
          Search the address on{" "}
          <a href="https://hpdonline.nyc.gov/hpdonline/" target="_blank" rel="noopener noreferrer">
            HPD Online
          </a>
          , the city&apos;s free building lookup. It shows open violations, complaints and bed bug filings for the building.
        </li>
        <li>Look at the block on Street View. Check what is on the ground floor and next door.</li>
        <li>Find the nearest subway stop and how many minutes it is on foot.</li>
        <li>Ask the agent to confirm you will see the exact unit for rent, not &quot;a similar one&quot;.</li>
        <li>Write down your must-haves and your deal-breakers so nothing gets forgotten on the day.</li>
      </ul>

      <h2>The building</h2>
      <ul>
        <li>Does the front door lock behind you? Does the buzzer or intercom work?</li>
        <li>Lobby, stairs and hallways: are they clean, lit, and free of bad smells?</li>
        <li>Is there an elevator, and is it working? If it&apos;s a walk-up, count the flights.</li>
        <li>Mailboxes and packages: are they locked or left out in the open?</li>
        <li>Trash area: is it tidy? Look for traps or droppings in the hallway and basement.</li>
        <li>Laundry: in the unit, in the building, or the nearest laundromat?</li>
      </ul>

      <h2>Inside the apartment</h2>
      <h3>Every room</h3>
      <ul>
        <li>Does it match the listing photos? Same unit, same condition, same size?</li>
        <li>Floors: sloping, soft spots, damage.</li>
        <li>Walls and ceilings: water stains, cracks, bubbling paint, fresh patches hiding something.</li>
        <li>Windows: do they open, close and lock? What do they look out on?</li>
        <li>Natural light: how bright is each room at the time of the visit?</li>
        <li>Closets and storage. Will your bed and couch actually fit, and fit through the door?</li>
        <li>Outlets: enough of them, and do they work?</li>
        <li>Heating and cooling: radiators, and where an air conditioner can go.</li>
        <li>Cell signal in every room.</li>
      </ul>

      <h3>Kitchen</h3>
      <ul>
        <li>Turn on the stove burners and the oven.</li>
        <li>Is the fridge cold and clean?</li>
        <li>Open the cabinet under the sink. Look for leaks and droppings.</li>
        <li>Counter space and cabinets: enough for how you cook?</li>
      </ul>

      <h3>Bathroom</h3>
      <ul>
        <li>Water pressure: run the shower and the sink.</li>
        <li>Hot water: how long does it take to get hot?</li>
        <li>Flush the toilet. Check that the drains are not slow.</li>
        <li>Is there a window or a fan? Look for mold on the ceiling and around the tub.</li>
      </ul>

      <h2>Noise and smell</h2>
      <p>These are the two things a listing can never show you, and the two things people regret most.</p>
      <ul>
        <li>Stand still for a full minute with the windows closed. Then open them and do it again.</li>
        <li>Listen for street traffic, neighbors, a bar or restaurant below, and trains.</li>
        <li>Smell: smoke, damp, gas, pets, or heavy air freshener covering something up.</li>
      </ul>

      <h2>The block</h2>
      <ul>
        <li>Walk to the subway and time it yourself.</li>
        <li>Where is the nearest grocery store, pharmacy and laundromat?</li>
        <li>Is there construction next door or across the street?</li>
        <li>How does the street feel? If you can, see it after dark too.</li>
      </ul>

      <h2>Questions for the agent or landlord</h2>
      <p>These are things nobody can see on a tour. Ask them by text or email so you have the answers in writing.</p>
      <ul>
        <li>What is the total move-in cost, and what is each charge for?</li>
        <li>When does the lease start and how long is it?</li>
        <li>Who pays for heat, hot water, gas and electricity?</li>
        <li>What is the pet policy?</li>
        <li>What income or guarantor do you need to qualify?</li>
        <li>How long has the apartment been empty?</li>
      </ul>
      <p>
        Good to know before you pay anything: in New York, an application fee (background and credit check) is capped at $20 and a security deposit is capped at one month&apos;s rent (
        <a href="https://ag.ny.gov/publications/residential-tenants-rights-guide" target="_blank" rel="noopener noreferrer">
          NY Attorney General tenants&apos; rights guide
        </a>
        ). And since June 11, 2025, the{" "}
        <a href="https://www.nyc.gov/site/dca/about/FAQ-Broker-Fees.page" target="_blank" rel="noopener noreferrer">
          FARE Act
        </a>{" "}
        means a broker hired by the landlord cannot charge you their fee. This is general information, not legal advice.
      </p>

      <h2>Red flags that it might be a scam</h2>
      <ul className="flags">
        <li>You are asked to pay a deposit or fee before anyone has been inside the apartment.</li>
        <li>The rent is far below similar apartments on the same block.</li>
        <li>The &quot;owner&quot; is out of town, cannot show the place, and offers to mail the keys.</li>
        <li>You are pushed to pay right now by wire transfer, gift card or crypto.</li>
        <li>The person showing it cannot open the actual unit.</li>
        <li>The same photos show up on other listings with a different address.</li>
      </ul>
      <p className="note">If something feels off, it usually is. Get eyes on the place before you send money.</p>

      <h2>Can&apos;t do the viewing yourself?</h2>
      <p>
        That is exactly what I do. I go to the apartment, film a detailed video tour, check the things on this list that you care about, and can FaceTime you live so you can ask questions on the spot. If you&apos;re renting from far away, read{" "}
        <Link href={OUT_OF_STATE_GUIDE.path}>how to rent an NYC apartment from out of state</Link> next.
      </p>
    </GuideShell>
  );
}
