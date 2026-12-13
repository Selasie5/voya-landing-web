import type { ReactNode } from "react";

/*
 * Web recreations of Voya mobile UI patterns (see voya-platform-mobile
 * .interface-design/system.md): warm neutral canvas, white cards, sunset as
 * the only hue, Tomato Grotesk, 20-bar segmented meter, ringed avatars.
 */

export function PhoneFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative mx-auto w-[300px] shrink-0 rounded-[52px] bg-ink p-[10px] shadow-[0_40px_80px_-24px_rgba(28,26,25,0.45),0_0_0_1px_rgba(255,255,255,0.06)_inset] ${className}`}
      aria-hidden="true"
    >
      <div className="relative h-[620px] overflow-hidden rounded-[42px] bg-canvas">
        <div className="absolute left-1/2 top-2.5 z-20 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-ink" />
        <div className="flex items-center justify-between px-7 pb-1 pt-3.5 text-[12px] font-medium text-ink">
          <span>9:41</span>
          <span className="flex items-center gap-1">
            <span className="h-2.5 w-4 rounded-[3px] border border-ink/70 p-[1px]">
              <span className="block h-full w-3/4 rounded-[1px] bg-ink" />
            </span>
          </span>
        </div>
        <div className="h-full px-4 pt-3">{children}</div>
      </div>
    </div>
  );
}

const avatarTones = [
  "bg-[#F6B48F] text-ink",
  "bg-[#5F5853] text-white",
  "bg-[#D9541F] text-white",
  "bg-[#A39B95] text-white",
  "bg-[#8F2D10] text-white",
  "bg-[#F08A5D] text-ink",
];

export function Avatar({
  name,
  tone = 0,
  size = 32,
  ringed = false,
}: {
  name: string;
  tone?: number;
  size?: number;
  ringed?: boolean;
}) {
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-full font-medium ${
        avatarTones[tone % avatarTones.length]
      } ${ringed ? "ring-2 ring-sunset ring-offset-2 ring-offset-white" : "ring-2 ring-white"}`}
      style={{ width: size, height: size, fontSize: size * 0.38 }}
    >
      {name.slice(0, 1)}
    </span>
  );
}

export function AvatarStack({ names, size = 24 }: { names: string[]; size?: number }) {
  return (
    <span className="flex -space-x-1.5">
      {names.map((name, index) => (
        <Avatar key={name} name={name} tone={index} size={size} />
      ))}
    </span>
  );
}

/** The app's SegmentedMeter: 20 rounded bars, always paired with a text percentage. */
export function SegmentedMeter({
  percent,
  bars = 20,
  height = 28,
  tone = "light",
}: {
  percent: number;
  bars?: number;
  height?: number;
  tone?: "light" | "dark";
}) {
  const filled = Math.round((percent / 100) * bars);
  return (
    <div className="flex items-end gap-[3px]" style={{ height }}>
      {Array.from({ length: bars }, (_, index) => (
        <span
          key={index}
          className={`h-full flex-1 rounded-full ${
            index < filled
              ? "bg-sunset"
              : tone === "dark"
                ? "bg-white/15"
                : "bg-line"
          }`}
        />
      ))}
    </div>
  );
}

export function StatusPill({
  children,
  tone = "sunset",
}: {
  children: ReactNode;
  tone?: "sunset" | "neutral" | "solid";
}) {
  const styles = {
    sunset: "bg-sand text-sunset-deep",
    neutral: "bg-canvas text-stone",
    solid: "bg-sunset text-white",
  } as const;
  return (
    <span
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium leading-none ${styles[tone]}`}
    >
      {children}
    </span>
  );
}

export function TripTabs({ active }: { active: string }) {
  const tabs = ["Plan", "Money", "People", "Chat"];
  return (
    <div className="flex gap-1.5">
      {tabs.map((tab) => (
        <span
          key={tab}
          className={`rounded-full px-3 py-1.5 text-[12px] font-medium ${
            tab === active ? "bg-sunset text-white" : "bg-white text-stone"
          }`}
        >
          {tab}
        </span>
      ))}
    </div>
  );
}

export function TripHeader({
  title,
  meta,
}: {
  title: string;
  meta: string;
}) {
  return (
    <div className="mb-4">
      <p className="text-[12px] text-stone">{meta}</p>
      <p className="mt-0.5 text-[22px] font-medium leading-[1.15] tracking-[-0.02em] text-ink">
        {title}
      </p>
    </div>
  );
}

/** Dashed orange route with paired waypoint dots, from the app's JourneySurface. */
export function JourneyRoute({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 240 80"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path
        d="M8 64 C 60 64, 70 16, 120 16 S 190 60, 232 22"
        stroke="#E8491F"
        strokeOpacity="0.36"
        strokeWidth="1.5"
        strokeDasharray="4 5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      <circle cx="8" cy="64" r="7" stroke="#E8491F" strokeOpacity="0.18" />
      <circle cx="8" cy="64" r="3.5" fill="#E8491F" fillOpacity="0.65" />
      <circle cx="232" cy="22" r="7" stroke="#E8491F" strokeOpacity="0.18" />
      <circle cx="232" cy="22" r="3.5" fill="#E8491F" fillOpacity="0.65" />
    </svg>
  );
}
