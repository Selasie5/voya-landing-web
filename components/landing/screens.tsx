import Image from "next/image";
import {
  ArrowRight,
  CaretUp,
  CheckCircle,
  CircleDashed,
  EyeSlash,
  LockSimple,
  Plus,
  Receipt,
  Sparkle,
  UsersThree,
  WifiHigh,
} from "@phosphor-icons/react/dist/ssr";
import {
  Avatar,
  AvatarStack,
  PhoneFrame,
  SegmentedMeter,
  StatusPill,
  TripHeader,
  TripTabs,
} from "./app-ui";

/* Plan together: itinerary with cost states, upvotes and a dates poll. */
export function PlanScreen() {
  const items = [
    {
      time: "10:00",
      title: "Stone Town food walk",
      cost: "Est. $35",
      status: "estimate" as const,
      votes: 5,
      going: ["Ama", "Kofi", "Esi", "Yaw"],
    },
    {
      time: "14:30",
      title: "Prison Island boat",
      cost: "$60",
      status: "confirmed" as const,
      votes: 6,
      going: ["Ama", "Kofi", "Esi", "Yaw", "Abena"],
    },
    {
      time: "18:15",
      title: "Sunset dhow cruise",
      cost: "Cost undecided",
      status: "undecided" as const,
      votes: 3,
      going: ["Esi", "Abena"],
    },
  ];

  return (
    <PhoneFrame>
      <TripHeader title="Zanzibar, finally" meta="12–18 Mar · 6 people" />
      <TripTabs active="Plan" />

      <p className="mb-2 mt-5 text-[12px] font-medium text-stone">Thu 13 Mar</p>
      <div className="space-y-2">
        {items.map((item) => (
          <div key={item.title} className="flex gap-3 rounded-[20px] bg-white p-3">
            <span className="w-9 pt-0.5 text-[11px] text-pebble">{item.time}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-medium text-ink">{item.title}</p>
              <div className="mt-1.5 flex items-center gap-2">
                {item.status === "confirmed" ? (
                  <StatusPill>
                    <CheckCircle size={11} weight="bold" /> {item.cost}
                  </StatusPill>
                ) : item.status === "estimate" ? (
                  <StatusPill tone="neutral">{item.cost}</StatusPill>
                ) : (
                  <StatusPill tone="neutral">
                    <CircleDashed size={11} weight="bold" /> {item.cost}
                  </StatusPill>
                )}
                <AvatarStack names={item.going.slice(0, 3)} size={18} />
              </div>
            </div>
            <span className="flex h-fit flex-col items-center rounded-full bg-canvas px-1.5 py-1 text-[11px] font-medium text-ink">
              <CaretUp size={11} weight="bold" className="text-sunset" />
              {item.votes}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-[20px] bg-white p-3.5">
        <div className="flex items-center justify-between">
          <p className="text-[13px] font-medium text-ink">When works for everyone?</p>
          <StatusPill tone="neutral">Closes Fri</StatusPill>
        </div>
        {[
          { label: "12–18 Mar", works: 5, width: "83%" },
          { label: "2–8 Apr", works: 2, width: "33%" },
        ].map((option, index) => (
          <div key={option.label} className="mt-2.5">
            <div className="mb-1 flex justify-between text-[11px]">
              <span className="text-ink">{option.label}</span>
              <span className="text-stone">{option.works} can make it</span>
            </div>
            <div className="h-1.5 rounded-full bg-canvas">
              <div
                className={`h-full rounded-full ${index === 0 ? "bg-sunset" : "bg-line-strong"}`}
                style={{ width: option.width }}
              />
            </div>
          </div>
        ))}
      </div>
    </PhoneFrame>
  );
}

/* Private budgets: comfort range meter, privacy note, group comfort in counts only. */
export function BudgetScreen() {
  const breakdown = [
    { label: "Stay", share: 42, className: "bg-[#D9541F]" },
    { label: "Flights", share: 31, className: "bg-[#8F2D10]" },
    { label: "Food", share: 15, className: "bg-[#F6B48F]" },
    { label: "Activities", share: 12, className: "bg-[#5F5853]" },
  ];

  return (
    <PhoneFrame>
      <TripHeader title="Your money" meta="Zanzibar, finally" />
      <TripTabs active="Money" />

      <div className="mt-5 rounded-[24px] bg-white p-4">
        <div className="flex items-center justify-between">
          <p className="text-[12px] text-stone">Your planned share</p>
          <StatusPill>
            <CheckCircle size={11} weight="bold" /> Within range
          </StatusPill>
        </div>
        <p className="mt-1 text-[34px] font-medium leading-none tracking-[-0.03em] text-ink">
          <span className="text-pebble">$</span>1,240
        </p>
        <div className="mt-4">
          <SegmentedMeter percent={73} height={26} />
        </div>
        <p className="mt-2.5 text-[12px] text-ink">Using 73% of your comfort range</p>
        <div className="mt-3 flex gap-1.5 border-t border-line pt-3 text-[11px] leading-snug text-stone">
          <EyeSlash size={13} className="mt-px shrink-0" aria-hidden="true" />
          Only you and the organiser can see this. It never changes what anyone owes.
        </div>
      </div>

      <div className="mt-2.5 rounded-[24px] bg-white p-4">
        <p className="text-[12px] text-stone">Where it goes</p>
        <div className="mt-2.5 flex h-2.5 gap-[3px] overflow-hidden rounded-full">
          {breakdown.map((item) => (
            <span key={item.label} className={item.className} style={{ width: `${item.share}%` }} />
          ))}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5">
          {breakdown.map((item) => (
            <span key={item.label} className="flex items-center gap-1.5 text-[11px] text-ink">
              <span className={`size-2 rounded-full ${item.className}`} />
              {item.label}
              <span className="ml-auto text-stone">{item.share}%</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mt-2.5 flex items-center gap-3 rounded-[24px] bg-white p-4">
        <span className="grid size-10 place-items-center rounded-full bg-sand text-sunset-deep">
          <UsersThree size={20} weight="fill" aria-hidden="true" />
        </span>
        <div>
          <p className="text-[13px] font-medium text-ink">4 of 6 are comfortable</p>
          <p className="text-[11px] text-stone">Counts only. Nobody sees amounts.</p>
        </div>
      </div>
    </PhoneFrame>
  );
}

/* Split and settle: expenses split exactly, settle-up in the fewest transfers. */
export function SettleScreen() {
  const transfers = [
    { from: "Kofi", to: "Ama", amount: "$148.50", toTone: 0 },
    { from: "Yaw", to: "Ama", amount: "$62.00", toTone: 0 },
    { from: "Abena", to: "Esi", amount: "$91.25", toTone: 2 },
  ];

  return (
    <PhoneFrame>
      <TripHeader title="Settle up" meta="Zanzibar, finally" />
      <TripTabs active="Money" />

      <div className="mt-5 rounded-[24px] bg-white p-4">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-canvas text-ink">
            <Receipt size={19} aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-medium text-ink">Dinner at Lukmaan</p>
            <p className="text-[11px] text-stone">Ama paid · split 4 ways</p>
          </div>
          <p className="text-[15px] font-medium text-ink">
            <span className="text-pebble">$</span>84<span className="text-pebble">.00</span>
          </p>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-1.5">
          {["Ama", "Kofi", "Esi", "Yaw"].map((name, index) => (
            <span
              key={name}
              className="flex flex-col items-center gap-1 rounded-2xl bg-canvas py-2 text-[10px] text-stone"
            >
              <Avatar name={name} tone={index} size={22} />
              $21.00
            </span>
          ))}
        </div>
      </div>

      <div className="mt-2.5 rounded-[24px] bg-white p-4">
        <p className="text-[13px] font-medium text-ink">3 transfers settle everything</p>
        <p className="text-[11px] text-stone">Instead of 11 back-and-forths</p>
        <div className="mt-3 space-y-2">
          {transfers.map((transfer, index) => (
            <div key={transfer.from} className="flex items-center gap-2 rounded-2xl bg-canvas p-2.5">
              <Avatar name={transfer.from} tone={index + 1} size={26} />
              <ArrowRight size={12} className="text-pebble" aria-hidden="true" />
              <Avatar name={transfer.to} tone={transfer.toTone} size={26} ringed />
              <span className="ml-1 text-[11px] text-stone">to {transfer.to}</span>
              <span className="ml-auto text-[12px] font-medium text-ink">{transfer.amount}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-2.5 rounded-full bg-sunset-deep py-3 text-center text-[13px] font-medium text-white shadow-[inset_0_1px_2px_rgba(255,255,255,0.28),inset_0_-2px_4px_rgba(0,0,0,0.2)]">
        Mark as paid
      </div>
    </PhoneFrame>
  );
}

/* Lock the trip: deposits, a deadline, and who is actually in. */
export function LockScreen() {
  const people = [
    { name: "Ama", done: true },
    { name: "Kofi", done: true },
    { name: "Esi", done: true },
    { name: "Yaw", done: true },
    { name: "Abena", done: true },
    { name: "Kwame", done: false },
  ];

  return (
    <PhoneFrame>
      <TripHeader title="Who's in?" meta="Zanzibar, finally" />
      <TripTabs active="People" />

      <div className="mt-5 overflow-hidden rounded-[24px] bg-ink p-4 text-white">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[12px] text-white/70">
            <LockSimple size={13} weight="fill" className="text-sunset" aria-hidden="true" />
            Locking
          </span>
          <span className="text-[12px] text-white/70">3 days left</span>
        </div>
        <p className="mt-2 text-[30px] font-medium leading-none tracking-[-0.03em]">
          5 of 6 confirmed
        </p>
        <div className="mt-4">
          <SegmentedMeter percent={83} height={22} tone="dark" />
        </div>
        <p className="mt-2.5 text-[11px] text-white/70">
          $150 deposit each · counts toward your share
        </p>
      </div>

      <div className="mt-2.5 rounded-[24px] bg-white p-2">
        {people.map((person, index) => (
          <div key={person.name} className="flex items-center gap-2.5 px-2 py-[7px]">
            <Avatar name={person.name} tone={index} size={28} />
            <span className="flex-1 text-[13px] text-ink">{person.name}</span>
            {person.done ? (
              <StatusPill>
                <CheckCircle size={11} weight="bold" /> Deposit in
              </StatusPill>
            ) : (
              <StatusPill tone="neutral">Waiting</StatusPill>
            )}
          </div>
        ))}
      </div>
    </PhoneFrame>
  );
}

/** Planner ideas: researched on trip creation, priced per person, one tap to add to the plan. */
export function IdeasScreen() {
  const ideas = [
    {
      title: "Prison Island boat & tortoises",
      meta: "Stone Town · 3 hrs",
      cost: "$60 pp",
      bookAhead: true,
      added: true,
    },
    {
      title: "Forodhani night food market",
      meta: "Stone Town · Evenings",
      cost: "$12 pp",
      bookAhead: false,
      added: false,
    },
    {
      title: "Jozani Forest red colobus walk",
      meta: "Jozani · Mornings best",
      cost: "$15 pp",
      bookAhead: false,
      added: false,
    },
  ];

  return (
    <PhoneFrame>
      <TripHeader title="Zanzibar, finally" meta="12–18 Mar · 6 people" />
      <TripTabs active="Plan" />

      <div className="mt-5 flex items-center gap-2">
        <span className="grid size-6 place-items-center rounded-full bg-sunset text-white">
          <Sparkle size={12} weight="fill" />
        </span>
        <p className="text-[13px] font-medium text-ink">Researched for your trip</p>
        <span className="ml-auto text-[11px] text-pebble">14 ideas</span>
      </div>

      <div className="mt-3 space-y-2">
        {ideas.map((idea) => (
          <div key={idea.title} className="rounded-[20px] bg-white p-3">
            <div className="flex items-start gap-2">
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium text-ink">{idea.title}</p>
                <p className="mt-0.5 text-[11px] text-pebble">{idea.meta}</p>
              </div>
              {idea.added ? (
                <StatusPill tone="solid">
                  <CheckCircle size={11} weight="bold" /> Added
                </StatusPill>
              ) : (
                <span className="grid size-6 place-items-center rounded-full bg-sand text-sunset-deep">
                  <Plus size={12} weight="bold" />
                </span>
              )}
            </div>
            <div className="mt-2 flex items-center gap-1.5">
              <StatusPill tone="neutral">{idea.cost}</StatusPill>
              {idea.bookAhead && <StatusPill>Book ahead</StatusPill>}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-[20px] bg-white p-3.5">
        <p className="text-[12px] font-medium text-ink">Daily spend per person</p>
        <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-center">
          {[
            ["Budget", "$35"],
            ["Mid", "$70", true],
            ["Comfort", "$140"],
          ].map(([label, value, active]) => (
            <div
              key={label as string}
              className={`rounded-2xl px-2 py-2 ${active ? "bg-sand ring-1 ring-sunset/40" : "bg-canvas"}`}
            >
              <p className="text-[14px] font-medium text-ink">{value}</p>
              <p className="text-[10px] text-stone">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </PhoneFrame>
  );
}

/** Trip card: each member's own virtual Visa, spending their share of the pot in any country. */
export function CardScreen() {
  const purchases = [
    { flag: "tz", place: "Forodhani night market", city: "Stone Town", local: "TZS 28,000", usd: "$10.80", who: "Ama" },
    { flag: "ke", place: "Java House, JKIA", city: "Nairobi layover", local: "KES 1,450", usd: "$11.20", who: "Kofi" },
    { flag: "ae", place: "Duty free", city: "Dubai", local: "AED 92", usd: "$25.05", who: "Esi" },
  ];

  return (
    <PhoneFrame>
      <TripHeader title="Zanzibar, finally" meta="12–18 Mar · 6 people" />
      <TripTabs active="Money" />

      <div className="mesh-gradient relative mt-5 aspect-[1.586] overflow-hidden rounded-[20px] p-4 text-white">
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[16px] font-medium tracking-[-0.02em]">voya</span>
            <WifiHigh size={18} className="rotate-90 text-white/80" />
          </div>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.12em] text-white/70">Your share left</p>
              <p className="text-[24px] font-medium leading-none tracking-[-0.03em]">$412.50</p>
            </div>
            <div className="text-right">
              <p className="text-[11px] tracking-[0.18em] text-white/85">•••• 4821</p>
              <p className="text-[10px] font-medium italic text-white/90">VISA</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-2 mt-4 flex items-center justify-between">
        <p className="text-[12px] font-medium text-stone">Group spending</p>
        <StatusPill tone="neutral">Everyone sees this</StatusPill>
      </div>
      <div className="space-y-2">
        {purchases.map((purchase, index) => (
          <div key={purchase.place} className="flex items-center gap-3 rounded-[20px] bg-white p-3">
            <Image
              src={`/flags/${purchase.flag}.svg`}
              alt=""
              width={28}
              height={28}
              unoptimized
              className="size-7 shrink-0 rounded-full object-cover ring-1 ring-black/5"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-medium text-ink">{purchase.place}</p>
              <p className="mt-0.5 flex items-center gap-1 text-[11px] text-pebble">
                <Avatar name={purchase.who} tone={index} size={14} />
                {purchase.who} · {purchase.city}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[13px] font-medium text-ink">{purchase.usd}</p>
              <p className="text-[10px] text-pebble">{purchase.local}</p>
            </div>
          </div>
        ))}
      </div>
    </PhoneFrame>
  );
}
