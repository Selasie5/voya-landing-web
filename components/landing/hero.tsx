"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, Island, Pause, Play } from "@phosphor-icons/react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { AnimatedHeroText } from "@/components/animated-hero-text";
import { WaitlistForm } from "@/components/waitlist-form";

const ease = [0.2, 0, 0, 1] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Honour reduced motion: hold the first frame instead of looping footage.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // The video can finish loading before hydration, missing onLoadedData.
    if (video.readyState >= 2) setIsReady(true);
    if (shouldReduceMotion) {
      video.pause();
      setIsPlaying(false);
    }
  }, [shouldReduceMotion]);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-svh w-full flex-col overflow-hidden bg-ink"
    >
      <motion.div
        className="absolute inset-0 -z-10"
        style={shouldReduceMotion ? undefined : { scale: videoScale }}
        aria-hidden="true"
      >
        <video
          ref={videoRef}
          className={`h-full w-full object-cover transition-opacity duration-[1400ms] ease-out ${
            isReady ? "opacity-100" : "opacity-0"
          }`}
          src="/videos/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onLoadedData={() => setIsReady(true)}
        />
      </motion.div>

      {/* Legibility scrims: dark top for the header, deeper bottom for the copy. */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/60 via-black/10 to-black/80"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_15%_85%,rgb(232_73_31/0.28),transparent_55%)]"
        aria-hidden="true"
      />

      <header className="flex items-center justify-between gap-4 p-6 md:px-12 md:py-8">
        <span className="flex select-none items-center gap-2 text-2xl font-medium tracking-tight text-white md:text-3xl">
          <Island
            className="text-burnt-orange"
            size="1.05em"
            weight="fill"
            aria-hidden="true"
          />
          voya
        </span>

        <nav className="flex items-center gap-2 sm:gap-3" aria-label="Primary">
          <a
            href="#how-it-works"
            className="hidden rounded-full px-4 py-2.5 text-sm text-white/80 transition-colors duration-200 hover:text-white md:inline-flex"
          >
            How it works
          </a>
          <a
            href="#features"
            className="hidden rounded-full px-4 py-2.5 text-sm text-white/80 transition-colors duration-200 hover:text-white md:inline-flex"
          >
            Features
          </a>
          <a
            href="#join"
            className="rounded-full bg-white/10 px-4 py-2.5 text-sm font-medium text-white ring-1 ring-white/25 backdrop-blur-md transition-colors duration-200 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Get early access
          </a>
        </nav>
      </header>

      <motion.div
        className="flex flex-1 items-end px-6 pb-10 pt-16 md:px-12 md:pb-16"
        style={shouldReduceMotion ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <div className="w-full max-w-4xl">
          <motion.p
            className="mb-6 inline-flex items-center gap-2 rounded-full bg-black/25 px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-white/85 ring-1 ring-white/15 backdrop-blur-md"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 3.2, ease }}
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-sunset opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-sunset" />
            </span>
            Launching early 2027 · iOS &amp; Android
          </motion.p>
          <AnimatedHeroText />
          <WaitlistForm idPrefix="hero" />
        </div>
      </motion.div>

      <div className="flex items-center justify-between px-6 pb-6 md:px-12 md:pb-8">
        <a
          href="#how-it-works"
          className="group inline-flex items-center gap-2 text-sm text-white/70 transition-colors duration-200 hover:text-white"
        >
          <span className="grid size-9 place-items-center rounded-full ring-1 ring-white/25 transition-colors duration-200 group-hover:bg-white/10">
            <ArrowDown size={16} aria-hidden="true" />
          </span>
          See how it works
        </a>

        <button
          type="button"
          onClick={togglePlayback}
          className="grid size-10 cursor-pointer place-items-center rounded-full bg-black/25 text-white ring-1 ring-white/20 backdrop-blur-md transition-colors duration-200 hover:bg-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          aria-label={isPlaying ? "Pause background video" : "Play background video"}
        >
          {isPlaying ? (
            <Pause size={16} weight="fill" aria-hidden="true" />
          ) : (
            <Play size={16} weight="fill" aria-hidden="true" />
          )}
        </button>
      </div>
    </section>
  );
}
