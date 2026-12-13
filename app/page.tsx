import { LoadingScreen } from "@/components/loading-screen";
import { Features } from "@/components/landing/features";
import { FinalCta } from "@/components/landing/final-cta";
import { Hero } from "@/components/landing/hero";
import { Journey } from "@/components/landing/journey";
import { Manifesto } from "@/components/landing/manifesto";
import { Moments } from "@/components/landing/moments";

export default function Home() {
  return (
    <main className="relative w-full bg-ink">
      <LoadingScreen />
      <Hero />
      <Manifesto />
      <Journey />
      <Features />
      <Moments />
      <FinalCta />
    </main>
  );
}
