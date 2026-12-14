import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Voya card terms",
  description:
    "How the Voya trip wallet and Voya card work: who issues the card, who holds the money, how spending is shared and what the group can see.",
};

/** The card issuer's own cardholder terms, when published. */
const ISSUER_TERMS_URL = process.env.NEXT_PUBLIC_CARD_ISSUER_TERMS_URL;

const LAST_UPDATED = "14 December 2026";

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-8 border-t border-line pt-10">
      <h2 className="text-2xl font-medium tracking-[-0.02em] text-ink">{title}</h2>
      <div className="mt-4 space-y-4 text-pretty text-base leading-relaxed text-stone [&_strong]:font-medium [&_strong]:text-ink">
        {children}
      </div>
    </section>
  );
}

const sections = [
  ["status", "Availability"],
  ["issuer", "Who provides the card"],
  ["eligibility", "Getting a card"],
  ["wallet", "The trip wallet"],
  ["spending", "How spending works"],
  ["visibility", "What the group can see"],
  ["fx", "Spending in other currencies"],
  ["security", "Card details and security"],
  ["issues", "Declines, refunds and disputes"],
  ["changes", "Changes to these terms"],
] as const;

export default function CardTermsPage() {
  return (
    <main className="min-h-screen bg-canvas px-6 py-16 md:px-12 md:py-24">
      <article className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm font-medium text-sunset-deep hover:underline">
          ← Back to Voya
        </Link>
        <p className="mt-10 text-sm font-medium uppercase tracking-[0.16em] text-sunset-deep">
          Legal
        </p>
        <h1 className="mt-3 text-balance text-4xl font-medium leading-[1.08] tracking-[-0.03em] text-ink md:text-5xl">
          Voya card terms
        </h1>
        <p className="mt-4 text-sm text-pebble">Last updated {LAST_UPDATED}</p>

        <div className="mt-8 rounded-3xl bg-sand p-6 text-base leading-relaxed text-ink ring-1 ring-peach">
          <p className="font-medium">The trip wallet and Voya card are not available yet.</p>
          <p className="mt-2 text-stone">
            We&apos;re completing licensing with our card partner. These terms describe how the
            features will work and take effect when they launch in your country. Your card
            issuer&apos;s cardholder agreement also applies, and it governs if the two ever
            conflict.
          </p>
        </div>

        <nav aria-label="On this page" className="mt-10">
          <ol className="grid gap-2 text-sm sm:grid-cols-2">
            {sections.map(([id, title], index) => (
              <li key={id}>
                <a href={`#${id}`} className="text-stone hover:text-sunset-deep">
                  {index + 1}. {title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-12 space-y-10">
          <Section id="status" title="1. Availability">
            <p>
              The trip wallet and Voya card switch on only once a licensed partner serves your
              country. Until then, Voya helps your group plan and keep track of shared costs, and
              you settle up with each other directly.
            </p>
          </Section>

          <Section id="issuer" title="2. Who provides the card">
            <p>
              Forge Studios Inc., the company behind Voya, is a technology company,{" "}
              <strong>not a bank</strong>. Voya cards are virtual Visa prepaid cards{" "}
              <strong>issued by our licensed card partner</strong>, and trip money is held by that
              partner, not by Voya. Which partner serves you depends on where you live.
            </p>
            <p>
              To get a card you must agree to the issuer&apos;s cardholder terms. The app shows
              them before your identity check.
              {ISSUER_TERMS_URL ? (
                <>
                  {" "}
                  You can also{" "}
                  <a
                    href={ISSUER_TERMS_URL}
                    className="font-medium text-sunset-deep underline underline-offset-2"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    read the issuer&apos;s cardholder terms
                  </a>
                  .
                </>
              ) : null}
            </p>
          </Section>

          <Section id="eligibility" title="3. Getting a card">
            <ul className="list-disc space-y-2 pl-5">
              <li>You must be an accepted member of the trip.</li>
              <li>
                You must pass the card issuer&apos;s identity check. Voya passes your details to the
                issuer for this purpose; the issuer decides who gets a card.
              </li>
              <li>You get one card per trip. It works only for that trip&apos;s wallet.</li>
              <li>
                The issuer may need your email address and other details to create your account.
              </li>
            </ul>
          </Section>

          <Section id="wallet" title="4. The trip wallet">
            <p>
              Each trip has one shared wallet in <strong>US dollars</strong>, held by our partner
              as a US dollar stablecoin. You can add money by stablecoin (USDT or USDC on the
              network shown in the app) and, where available, by bank transfer.
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Money you add counts toward <strong>your share</strong> of the pot.
              </li>
              <li>
                Send stablecoins only on the network shown. Funds sent on another network or in
                another asset may be lost and may not be recoverable.
              </li>
              <li>The wallet does not pay interest. Stablecoins are not bank deposits.</li>
            </ul>
          </Section>

          <Section id="spending" title="5. How spending works">
            <p>
              Your card spends <strong>your share</strong>: what you&apos;ve put in, minus what has
              been charged to you. A purchase goes through if it&apos;s within your share and the
              pot can cover it; otherwise it&apos;s declined.
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>Purchases are personal by default.</strong> You or the organiser can mark a
                purchase as for a plan item (split the way that item is split) or for everyone
                (split equally across accepted members).
              </li>
              <li>
                <strong>Ask the group.</strong> To spend beyond your share, you can send a request.
                If the organiser approves it, your next purchase up to that amount is allowed and
                shared. Approvals are single-use and expire after 24 hours.
              </li>
              <li>
                <strong>Organiser guardrails.</strong> The organiser can require approval above an
                amount and set daily or total limits on a member&apos;s card.
              </li>
              <li>
                Your balance can go below zero after splits or adjustments. That means you owe the
                pot and should settle up with the group.
              </li>
            </ul>
          </Section>

          <Section id="visibility" title="6. What the group can see">
            <p>
              Shared money works on trust, so <strong>everyone on the trip can see every
              card&apos;s spending</strong>: who spent, where, when and how much, and each
              member&apos;s balance. Your private comfort budget is never shown to anyone.
            </p>
          </Section>

          <Section id="fx" title="7. Spending in other currencies">
            <p>
              Your card works wherever Visa is accepted. When you pay in another currency, the
              amount is converted to US dollars at the time of the purchase. Rates and any
              conversion margin are shown in the app before they apply. Merchants or ATMs may add
              their own fees.
            </p>
          </Section>

          <Section id="security" title="8. Card details and security">
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Voya never stores your full card number or security code. Full details are shown
                only to you, through the issuer&apos;s secure display.
              </li>
              <li>
                You or the organiser can freeze your card at any time in the app. Frozen cards
                decline new purchases.
              </li>
              <li>Keep your phone and Voya account secure, and freeze your card if you suspect misuse.</li>
            </ul>
          </Section>

          <Section id="issues" title="9. Declines, refunds and disputes">
            <p>
              The app shows why a purchase was declined. Refunds and reversals go back to the trip
              wallet and to the share of whoever was charged. Disputes about a purchase and
              unauthorised use are handled under the issuer&apos;s cardholder terms; contact Voya and we&apos;ll help you raise them.
            </p>
          </Section>

          <Section id="changes" title="10. Changes to these terms">
            <p>
              We may update these terms as the product and the law change. We&apos;ll tell you in
              the app before material changes take effect.
            </p>
          </Section>
        </div>

        <p className="mt-16 border-t border-line pt-8 text-sm text-pebble">
          Voya is a product of Forge Studios Inc. Forge Studios Inc. is a technology company, not a
          bank.
        </p>
      </article>
    </main>
  );
}
