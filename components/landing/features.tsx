import Image from "next/image";
import type { ReactNode } from "react";
import { Check } from "@phosphor-icons/react/dist/ssr";
import { JourneyRoute } from "./app-ui";
import { Reveal } from "./reveal";
import { BudgetScreen, CardScreen, IdeasScreen, LockScreen, PlanScreen, SettleScreen } from "./screens";

type Feature = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
  screen: ReactNode;
  photo?: { src: string; caption: string };
};

const features: Feature[] = [
  {
    id: "ai-planner",
    eyebrow: "AI trip research",
    title: "The research is done before the group chat wakes up",
    body: "Name a destination and Voya's planner goes to work, checking current prices and opening details from real sources. You get the best things to do there, what each really costs per person, and what a day there costs at your level.",
    points: [
      "10 to 15 ideas suited to your dates and season",
      "Real per-person prices, shown in your trip's currency",
      "Flags what sells out, plus tips for getting around and paying",
      "Add any idea to the plan with one tap",
    ],
    screen: <IdeasScreen />,
  },
  {
    id: "plan",
    eyebrow: "Plan together",
    title: "An itinerary everyone actually helped build",
    body: "Drop ideas into the trip, upvote the ones you love and settle the big questions with a quick poll. Every item shows whether its cost is a guess or a done deal.",
    points: [
      "Polls for dates and destinations, with clear winners",
      "Choose what you join; your share follows",
      "Estimates and confirmed costs, clearly marked",
    ],
    screen: <PlanScreen />,
    photo: { src: "/images/trip-friends.jpg", caption: "Planned by everyone, not just the organiser" },
  },
  {
    id: "budget",
    eyebrow: "Private budgets",
    title: "Say what you're comfortable spending. Only you see it.",
    body: "Set a personal comfort range and Voya tells you, quietly, how the plan sits against it. The group only ever sees how many people are comfortable, never the amounts.",
    points: [
      "A live meter for your planned share",
      "Group comfort shown as counts, never figures",
      "Budgets never appear in chat, activity or your Wrap",
    ],
    screen: <BudgetScreen />,
    photo: { src: "/images/trip-split.jpg", caption: "No awkward money conversations" },
  },
  {
    id: "card",
    eyebrow: "Your trip card",
    title: "One card, spend easily in any country",
    body: "Everyone gets their own virtual Visa that spends from the trip's shared dollar wallet. Tap to pay in Stone Town, on the layover or at duty free. It converts as you pay, and the group sees every purchase as it happens.",
    points: [
      "Your own card, spending your share of the pot",
      "Works wherever Visa does, no cash or bureau needed",
      "Every purchase visible to the group: who, where, how much",
      "Assign a purchase to a plan item and it splits itself",
    ],
    screen: <CardScreen />,
  },
  {
    id: "split",
    eyebrow: "Split fairly, settle fast",
    title: "Exact splits, down to the last cent",
    body: "Log who paid and who was there. Voya allocates every amount exactly, then works out the fewest transfers needed to make everyone square.",
    points: [
      "Equal, by share or exact amounts",
      "Only the people who joined pay for it",
      "A settle-up plan with the fewest transfers",
    ],
    screen: <SettleScreen />,
    photo: { src: "/images/trip-budget.jpg", caption: "Square before the flight home" },
  },
  {
    id: "lock",
    eyebrow: "Lock it in",
    title: "Turn “I'm in” into actually in",
    body: "When the plan is ready, start a lock with a deposit and a deadline. Everyone sees who has confirmed, and deposits count toward each person's share.",
    points: [
      "A fixed or percentage deposit",
      "Reminders before the deadline",
      "Organisers decide what happens with late confirmers",
    ],
    screen: <LockScreen />,
  },
];

function FeatureVisual({ feature }: { feature: Feature }) {
  return (
    <div className="relative flex min-h-[600px] items-center justify-center overflow-hidden rounded-[36px] py-10 sm:min-h-[720px]">
      {feature.photo ? (
        <>
          <Image
            src={feature.photo.src}
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/70" />
          <p className="absolute bottom-6 left-6 right-6 z-10 hidden text-sm text-white/90 sm:block">
            {feature.photo.caption}
          </p>
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-sand" />
          <JourneyRoute className="absolute inset-x-6 top-10 h-40 w-[calc(100%-3rem)] opacity-90" />
          <JourneyRoute className="absolute inset-x-6 bottom-10 h-40 w-[calc(100%-3rem)] -scale-x-100 opacity-60" />
        </>
      )}
      <div className="relative z-10 origin-center scale-[0.86] sm:scale-100">{feature.screen}</div>
    </div>
  );
}

export function Features() {
  return (
    <section id="features" className="scroll-mt-8 bg-white px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.16em] text-sunset-deep">
            Inside the app
          </p>
          <h2 className="text-balance text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-ink md:text-5xl">
            The hard parts of group travel, handled
          </h2>
        </Reveal>

        <div className="mt-20 space-y-28 md:mt-28 md:space-y-40">
          {features.map((feature, index) => (
            <article
              key={feature.id}
              id={feature.id}
              className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20"
            >
              <Reveal className={index % 2 === 1 ? "lg:order-2" : undefined}>
                <FeatureVisual feature={feature} />
              </Reveal>

              <Reveal delay={0.1} className={index % 2 === 1 ? "lg:order-1" : undefined}>
                <p className="mb-4 flex items-center gap-3 text-sm font-medium text-sunset-deep">
                  <span className="grid size-7 place-items-center rounded-full bg-sand text-xs">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {feature.eyebrow}
                </p>
                <h3 className="text-balance text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-ink md:text-[2.6rem]">
                  {feature.title}
                </h3>
                <p className="mt-5 text-pretty text-base leading-relaxed text-stone md:text-lg">
                  {feature.body}
                </p>
                <ul className="mt-8 space-y-3.5">
                  {feature.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-base text-ink">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-sunset text-white">
                        <Check size={11} weight="bold" aria-hidden="true" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
