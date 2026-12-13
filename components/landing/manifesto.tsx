"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

const statement =
  "Group trips usually die in the group chat. Voya turns the idea into a plan, keeps everyone's budget private, and makes splitting the cost feel fair.";

function Word({
  children,
  progress,
  range,
  highlight,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  highlight: boolean;
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className={highlight ? "text-sunset" : undefined}>
      {children}{" "}
    </motion.span>
  );
}

export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });

  const words = statement.split(" ");
  const highlighted = new Set(["plan,", "private,", "fair."]);

  return (
    <section className="bg-canvas px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-5xl">
        <p className="mb-8 text-sm font-medium uppercase tracking-[0.16em] text-sunset-deep">
          Why Voya
        </p>
        <p
          ref={ref}
          className="text-balance text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-ink sm:text-4xl md:text-5xl lg:text-[3.6rem]"
        >
          {shouldReduceMotion
            ? statement
            : words.map((word, index) => (
                <Word
                  key={`${word}-${index}`}
                  progress={scrollYProgress}
                  range={[index / words.length, (index + 1) / words.length]}
                  highlight={highlighted.has(word)}
                >
                  {word}
                </Word>
              ))}
        </p>
      </div>
    </section>
  );
}
