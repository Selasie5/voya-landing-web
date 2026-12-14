import Link from "next/link";
import { Island } from "@phosphor-icons/react/dist/ssr";
import { WaitlistForm } from "@/components/waitlist-form";
import { Reveal } from "./reveal";

export function FinalCta() {
  const currentYear = new Date().getFullYear();

  return (
    <section id="join" className="scroll-mt-8 bg-ink px-4 pb-4 md:px-6 md:pb-6">
      <div className="mesh-gradient relative overflow-hidden rounded-[36px] px-6 py-24 md:rounded-[44px] md:px-12 md:py-36">
        <Reveal className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
          <Island size={44} weight="fill" className="text-white" aria-hidden="true" />
          <h2 className="mt-8 text-balance text-4xl font-medium leading-[1.04] tracking-[-0.035em] text-white md:text-6xl">
            Your next trip is closer than the group chat thinks
          </h2>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-white/85 md:text-lg">
            Voya launches on iOS and Android in early 2027. Join the waitlist
            and you&apos;ll be among the first to plan a trip with it.
          </p>
          <div className="flex w-full justify-center">
            <WaitlistForm idPrefix="footer" />
          </div>
        </Reveal>
      </div>

      <footer className="grid gap-8 px-2 pb-6 pt-10 text-sm leading-relaxed md:grid-cols-2 md:gap-16 md:px-6">
        <div className="space-y-3">
          <span className="flex items-center gap-2 text-base font-medium text-white">
            <Island className="text-burnt-orange" size="1.05em" weight="fill" aria-hidden="true" />
            voya
          </span>
          <p className="font-medium text-white/85">
            &copy; {currentYear} Forge Studios Inc. All rights reserved.
          </p>
          <p className="text-white/55">Voya is a product of Forge Studios Inc.</p>
          <Link
            href="/card-terms"
            className="inline-block text-white/75 underline underline-offset-4 hover:text-white"
          >
            Card terms
          </Link>
        </div>
        <p className="max-w-xl text-pretty text-white/55 md:justify-self-end md:pt-9">
          Forge Studios Inc. is a technology company, not a bank. Voya does not
          hold or take custody of your money. The trip wallet and Voya card,
          coming soon, are provided by licensed partners, who hold trip funds and
          issue the cards.
        </p>
      </footer>
    </section>
  );
}
