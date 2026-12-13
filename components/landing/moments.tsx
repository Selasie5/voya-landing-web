import Image from "next/image";
import type { ReactNode } from "react";
import {
  At,
  Bell,
  CaretRight,
  ChatsCircle,
  CurrencyCircleDollar,
  Hash,
  Images,
  MoonStars,
  Sparkle,
  Ticket,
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
      className={`relative overflow-hidden rounded-[28px] bg-ink-soft p-6 ring-1 ring-white/[0.06] md:p-8 ${className}`}
    >
      {children}
    </Reveal>
  );
}

function CardTitle({
  icon,
  title,
  body,
}: {
  icon: ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div className="relative z-10">
      <span className="mb-5 grid size-10 place-items-center rounded-full bg-white/[0.07] text-sunset">
        {icon}
      </span>
      <h3 className="text-xl font-medium tracking-[-0.015em] text-white">{title}</h3>
      <p className="mt-2 max-w-sm text-pretty text-sm leading-relaxed text-white/60">{body}</p>
    </div>
  );
}

export function Moments() {
  return (
    <section className="bg-ink px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.16em] text-sunset">
            And everything in between
          </p>
          <h2 className="text-balance text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-white md:text-5xl">
            The trip lives in one place, not twelve
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-4 md:mt-20 md:grid-cols-3">
          {/* Trip chat */}
          <Card className="md:col-span-2">
            <div className="grid gap-8 md:grid-cols-[1fr_1.15fr] md:items-end">
              <CardTitle
                icon={<ChatsCircle size={20} weight="fill" aria-hidden="true" />}
                title="Chat that knows the plan"
                body="Mention friends, link itinerary items and drop polls right into the conversation. Decisions stop getting buried."
              />
              <div className="space-y-2.5" aria-hidden="true">
                <div className="flex items-end gap-2">
                  <Avatar name="Esi" tone={2} size={28} />
                  <p className="max-w-[85%] rounded-[20px] rounded-bl-md bg-white/[0.08] px-4 py-2.5 text-sm text-white/90">
                    <span className="inline-flex items-center text-sunset">
                      <At size={13} weight="bold" />
                      Kofi
                    </span>{" "}
                    can you confirm the boat for Thursday?
                  </p>
                </div>
                <div className="ml-9 inline-flex items-center gap-2 rounded-2xl bg-white/[0.05] px-3 py-2 text-xs text-white/75 ring-1 ring-white/10">
                  <Hash size={13} className="text-sunset" />
                  Prison Island boat
                  <span className="rounded-full bg-sunset/15 px-2 py-0.5 text-[11px] text-[#FFAB8E]">$60</span>
                </div>
                <div className="flex flex-row-reverse items-end gap-2">
                  <Avatar name="Kofi" tone={1} size={28} />
                  <p className="max-w-[85%] rounded-[20px] rounded-br-md bg-sunset-deep px-4 py-2.5 text-sm text-white">
                    Done. Cost confirmed, splitting 5 ways
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Invite code */}
          <Card delay={0.08}>
            <CardTitle
              icon={<Ticket size={20} weight="fill" aria-hidden="true" />}
              title="Join with six digits"
              body="Friends preview the trip before they even make an account."
            />
            <div className="mt-8 flex gap-1.5" aria-hidden="true">
              {["4", "8", "2", "9", "1", "3"].map((digit, index) => (
                <span
                  key={index}
                  className={`grid h-14 flex-1 place-items-center rounded-2xl text-2xl font-medium text-white ${
                    index === 5 ? "bg-white/[0.08] ring-2 ring-sunset" : "bg-white/[0.08]"
                  }`}
                >
                  {digit}
                </span>
              ))}
            </div>
          </Card>

          {/* Shared photos */}
          <Card delay={0.04}>
            <CardTitle
              icon={<Images size={20} weight="fill" aria-hidden="true" />}
              title="Every photo, one album"
              body="Everyone's shots land together, matched to the moments in your plan."
            />
            <div className="mt-8 grid grid-cols-3 gap-1.5" aria-hidden="true">
              {["/images/trip-friends.jpg", "/images/trip-budget.jpg", "/images/trip-split.jpg"].map(
                (src, index) => (
                  <div key={src} className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                    <Image src={src} alt="" fill sizes="160px" className="object-cover" />
                    {index === 2 && (
                      <span className="absolute inset-0 grid place-items-center bg-black/45 text-sm font-medium text-white">
                        +214
                      </span>
                    )}
                  </div>
                ),
              )}
            </div>
          </Card>

          {/* Wrap */}
          <Reveal
            delay={0.12}
            className="mesh-gradient relative overflow-hidden rounded-[28px] p-6 md:col-span-2 md:p-8"
          >
            <div className="relative z-10 grid gap-8 md:grid-cols-[1fr_1fr] md:items-end">
              <div>
                <span className="mb-5 grid size-10 place-items-center rounded-full bg-white/15 text-white">
                  <Sparkle size={20} weight="fill" aria-hidden="true" />
                </span>
                <h3 className="text-xl font-medium tracking-[-0.015em] text-white">
                  Your trip, wrapped
                </h3>
                <p className="mt-2 max-w-sm text-pretty text-sm leading-relaxed text-white/80">
                  When you get home, Voya pulls the days, the photos and the
                  best moments into a Wrap worth sharing. Your budget never
                  shows up in it.
                </p>
              </div>
              <div className="rounded-[24px] bg-black/25 p-5 text-white ring-1 ring-white/15 backdrop-blur-md" aria-hidden="true">
                <p className="text-xs uppercase tracking-[0.14em] text-white/70">Zanzibar Wrap</p>
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {[
                    ["7", "days"],
                    ["6", "friends"],
                    ["412", "photos"],
                  ].map(([value, label]) => (
                    <div key={label}>
                      <p className="text-3xl font-medium tracking-[-0.03em]">{value}</p>
                      <p className="text-xs text-white/70">{label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between rounded-2xl bg-white/10 px-3.5 py-2.5 text-sm">
                  <span className="text-white/75">Top moment</span>
                  <span className="font-medium">Sunset dhow cruise</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Small cards */}
          <Card delay={0.04}>
            <CardTitle
              icon={<Bell size={20} weight="fill" aria-hidden="true" />}
              title="Your move, up front"
              body="Home shows the next three things that need you: a vote, a cost to confirm, a share to pay."
            />
            <div className="mt-6 space-y-1.5" aria-hidden="true">
              {["Vote on dates", "Confirm boat cost"].map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between rounded-2xl bg-white/[0.06] px-3.5 py-2.5 text-sm text-white/85"
                >
                  {item}
                  <CaretRight size={14} className="text-white/40" />
                </div>
              ))}
            </div>
          </Card>
          <Card delay={0.08}>
            <CardTitle
              icon={<CurrencyCircleDollar size={20} weight="fill" aria-hidden="true" />}
              title="Your currency, always"
              body="Each trip runs in one currency for clean maths, and Voya shows you what it means in yours."
            />
            <div className="mt-6 flex items-center gap-2 text-sm" aria-hidden="true">
              <span className="rounded-full bg-white/[0.08] px-3 py-1.5 text-white">TZS 150,000</span>
              <span className="text-white/40">≈</span>
              <span className="rounded-full bg-sunset/15 px-3 py-1.5 text-[#FFAB8E]">GHS 640</span>
            </div>
          </Card>
          <Card delay={0.12}>
            <CardTitle
              icon={<MoonStars size={20} weight="fill" aria-hidden="true" />}
              title="Built for the late-night planning"
              body="A warm dark mode that follows your phone, for when the trip gets planned at 1am."
            />
            <div className="mt-6 flex gap-2" aria-hidden="true">
              <span className="h-10 flex-1 rounded-2xl bg-canvas" />
              <span className="h-10 flex-1 rounded-2xl bg-[#161514] ring-1 ring-white/10" />
              <span className="h-10 w-10 rounded-full bg-sunset" />
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
