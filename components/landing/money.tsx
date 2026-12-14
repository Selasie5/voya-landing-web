import Link from "next/link";
import type { ReactNode } from "react";
import {
  Check,
  Coins,
  PiggyBank,
} from "@phosphor-icons/react/dist/ssr";
import { Avatar } from "./app-ui";
import { Reveal } from "./reveal";

function Card({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <Reveal
      delay={delay}
      className={`relative overflow-hidden rounded-[28px] bg-white p-6 ring-1 ring-line md:p-8 ${className}`}
    >
      {children}
    </Reveal>
  );
}

function CardTitle({ icon, title, body }: { icon: ReactNode; title: string; body: string }) {
  return (
    <div className="relative z-10">
      <span className="mb-5 grid size-10 place-items-center rounded-full bg-sand text-sunset-deep">
        {icon}
      </span>
      <h3 className="text-xl font-medium tracking-[-0.015em] text-ink">{title}</h3>
      <p className="mt-2 max-w-sm text-pretty text-sm leading-relaxed text-stone">{body}</p>
    </div>
  );
}

const contributors = [
  { name: "Ama", paid: true },
  { name: "Kofi", paid: true },
  { name: "Esi", paid: true },
  { name: "Yaw", paid: true },
  { name: "Adjoa", paid: false },
];


export function Money() {
  return (
    <section id="money" className="scroll-mt-8 bg-canvas px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.16em] text-sunset-deep">
            Once the plan is set
          </p>
          <h2 className="text-balance text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-ink md:text-5xl">
            One pot, and it holds its value
          </h2>
          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-stone md:text-lg">
            Everyone chips into one shared trip wallet in US dollars, so the
            money is ready and safe long before anyone boards.
          </p>
          <p className="mt-4 text-sm text-pebble">
            Trip wallets and Voya cards are coming soon, provided by licensed
            partners.{" "}
            <Link
              href="/card-terms"
              className="font-medium text-sunset-deep underline underline-offset-2"
            >
              Card terms
            </Link>
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 md:mt-20 md:grid-cols-3">
          {/* Pooled trip fund */}
          <Card className="md:col-span-2">
            <div className="grid gap-8 md:grid-cols-[1fr_1.1fr] md:items-end">
              <CardTitle
                icon={<PiggyBank size={20} weight="fill" aria-hidden="true" />}
                title="One pot for the whole group"
                body="Pool funds for flights, stays and the boat everyone voted for. Everyone sees who has put in what, and nobody fronts the cost alone."
              />
              <div className="rounded-[24px] bg-canvas p-5 ring-1 ring-line" aria-hidden="true">
                <div className="flex items-baseline justify-between">
                  <p className="text-xs uppercase tracking-[0.14em] text-pebble">Zanzibar trip fund</p>
                  <p className="text-xs font-medium text-sunset-deep">80%</p>
                </div>
                <p className="mt-2 text-3xl font-medium tracking-[-0.03em] text-ink">
                  $2,400 <span className="text-base text-pebble">of $3,000</span>
                </p>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-line">
                  <div className="h-full w-4/5 rounded-full bg-sunset" />
                </div>
                <ul className="mt-5 flex justify-between">
                  {contributors.map((person, index) => (
                    <li key={person.name} className="flex flex-col items-center gap-1.5">
                      <span className="relative">
                        <Avatar name={person.name} tone={index} size={34} />
                        {person.paid && (
                          <span className="absolute -bottom-0.5 -right-0.5 grid size-4 place-items-center rounded-full bg-sunset text-white ring-2 ring-canvas">
                            <Check size={9} weight="bold" />
                          </span>
                        )}
                      </span>
                      <span className={`text-[11px] ${person.paid ? "text-ink" : "text-pebble"}`}>
                        {person.paid ? "$600" : "Pending"}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>

          {/* Stablecoin balance */}
          <Card delay={0.04}>
            <CardTitle
              icon={<Coins size={20} weight="fill" aria-hidden="true" />}
              title="Held in stablecoins"
              body="The pot is held as a dollar stablecoin, so it doesn't shrink with your local currency while you wait to fly. Fund it by bank transfer or USDT/USDC."
            />
            <div className="mt-8 space-y-2" aria-hidden="true">
              <div className="flex items-center justify-between rounded-2xl bg-canvas px-4 py-3 ring-1 ring-line">
                <span className="flex items-center gap-2 text-sm text-ink">
                  <span className="grid size-6 place-items-center rounded-full bg-ink text-[10px] font-medium text-white">$</span>
                  USDC
                </span>
                <span className="text-sm font-medium text-ink">2,400.00</span>
              </div>
              <p className="px-1 text-xs text-pebble">Pegged 1:1 to the US dollar</p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
