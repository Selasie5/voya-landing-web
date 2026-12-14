"use client";

import { useEffect, useRef, useState } from "react";
import {
  AirplaneTilt,
  CalendarCheck,
  Confetti,
  HourglassMedium,
  PaperPlaneTilt,
  SunHorizon,
} from "@phosphor-icons/react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

/* The six trip phases the platform tracks: invited → planning → collecting → countdown → live → afterglow. */
const phases = [
  {
    icon: PaperPlaneTilt,
    name: "Invite",
    copy: "Share a six-digit code or link. Friends see the trip before they sign up.",
  },
  {
    icon: CalendarCheck,
    name: "Plan",
    copy: "Build the itinerary together. Vote on dates, upvote ideas, see costs firm up.",
  },
  {
    icon: HourglassMedium,
    name: "Lock in",
    copy: "Set a deposit and a deadline. Voya shows exactly who is in and who is not.",
  },
  {
    icon: AirplaneTilt,
    name: "Countdown",
    copy: "Final costs, who owes what, and the days ticking down on everyone's home screen.",
  },
  {
    icon: SunHorizon,
    name: "Live",
    copy: "Today's plan, shared photos and expenses logged as they happen.",
  },
  {
    icon: Confetti,
    name: "Afterglow",
    copy: "Settle up in the fewest transfers and relive it all in your trip Wrap.",
  },
];

export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.6"],
  });
  const routeProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // The mobile route must stop at the last stop, not run past its text into the next section.
  const lastStopRef = useRef<HTMLLIElement>(null);
  const [mobileRouteHeight, setMobileRouteHeight] = useState(0);

  useEffect(() => {
    const list = ref.current;
    const lastStop = lastStopRef.current;
    if (!list || !lastStop) return;
    const measure = () => setMobileRouteHeight(lastStop.offsetTop);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="how-it-works" className="scroll-mt-8 bg-canvas px-6 pb-28 md:px-12 md:pb-40">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.16em] text-sunset-deep">
            From group chat to boarding gate
          </p>
          <h2 className="text-balance text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-ink md:text-5xl">
            One app for every stage of the trip
          </h2>
          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-stone md:text-lg">
            Voya knows where your trip is and puts the next move up front, so
            nobody has to chase anybody.
          </p>
        </div>

        <div ref={ref} className="relative mt-16 md:mt-24">
          {/* Route: horizontal on desktop, vertical on mobile. */}
          <svg
            className="absolute left-0 right-0 top-7 hidden h-4 w-full md:block"
            viewBox="0 0 1000 16"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line x1="40" y1="8" x2="960" y2="8" stroke="#CFC7BD" strokeWidth="1.5" strokeDasharray="4 6" vectorEffect="non-scaling-stroke" />
            <motion.line
              x1="40"
              y1="8"
              x2="960"
              y2="8"
              stroke="#E8491F"
              strokeWidth="2"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={{ pathLength: shouldReduceMotion ? 1 : routeProgress }}
            />
          </svg>
          {/* Mobile: runs from the first stop's centre to the last stop's centre only. */}
          <div
            className="absolute left-7 top-7 w-0 -translate-x-1/2 md:hidden"
            style={{ height: mobileRouteHeight }}
            aria-hidden="true"
          >
            <div className="absolute inset-y-0 left-0 border-l-[1.5px] border-dashed border-line-strong" />
            <motion.div
              className="absolute inset-y-0 -left-px w-0.5 origin-top rounded-full bg-sunset"
              style={{ scaleY: shouldReduceMotion ? 1 : routeProgress }}
            />
          </div>

          <ol className="relative grid gap-10 md:grid-cols-6 md:gap-6">
            {phases.map((phase, index) => {
              const Icon = phase.icon;
              return (
                <motion.li
                  key={phase.name}
                  ref={index === phases.length - 1 ? lastStopRef : undefined}
                  className="flex gap-5 md:flex-col md:gap-0"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.6, delay: index * 0.08, ease: [0.2, 0, 0, 1] }}
                >
                  <span className="relative grid size-14 shrink-0 place-items-center rounded-full bg-white text-sunset-deep ring-1 ring-line md:mx-0">
                    <Icon size={22} weight="duotone" aria-hidden="true" />
                    <span className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-ink text-[10px] font-medium text-white">
                      {index + 1}
                    </span>
                  </span>
                  <div className="md:mt-6">
                    <h3 className="text-lg font-medium tracking-[-0.01em] text-ink">{phase.name}</h3>
                    <p className="mt-1.5 text-pretty text-sm leading-relaxed text-stone">
                      {phase.copy}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
