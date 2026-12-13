"use client";

import { useWaitlist } from "@clerk/nextjs";
import { Island } from "@phosphor-icons/react";

export function WaitlistForm({ idPrefix = "waitlist" }: { idPrefix?: string }) {
  const inputId = `${idPrefix}-email`;
  const errorId = `${idPrefix}-email-error`;
  const { waitlist, errors, fetchStatus } = useWaitlist();
  const isSubmitting = fetchStatus === "fetching";
  const emailError = errors.fields.emailAddress?.longMessage;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const emailAddress = String(formData.get("emailAddress") ?? "").trim();

    if (!emailAddress || isSubmitting) return;

    await waitlist.join({ emailAddress });
  }

  if (waitlist.id) {
    return (
      <div
        className="mt-8 flex w-full max-w-xl items-center gap-3 text-white md:mt-10"
        role="status"
      >
        <Island
          className="text-burnt-orange shrink-0"
          size={34}
          weight="fill"
          aria-hidden="true"
        />
        <p className="font-sans text-sm leading-relaxed sm:text-base">
          You&apos;re on the waitlist. Check your inbox for confirmation.
        </p>
      </div>
    );
  }

  return (
    <form
      className="mt-8 w-full max-w-xl md:mt-10"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:rounded-full sm:bg-white/10 sm:p-1.5 sm:ring-1 sm:ring-white/20 sm:backdrop-blur-md">
        <label htmlFor={inputId} className="sr-only">
          Email address
        </label>
        <input
          id={inputId}
          name="emailAddress"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Enter your email"
          required
          disabled={isSubmitting}
          aria-invalid={emailError ? true : undefined}
          aria-describedby={emailError ? errorId : undefined}
          className="font-sans min-h-12 min-w-0 flex-1 rounded-full bg-white/10 px-5 text-base text-white outline-none ring-1 ring-white/20 transition-colors placeholder:text-white/55 focus:bg-white/15 focus:ring-2 focus:ring-white/70 disabled:cursor-wait disabled:opacity-70 sm:bg-transparent sm:ring-0 sm:focus:bg-transparent sm:focus:ring-0"
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="font-sans min-h-12 shrink-0 cursor-pointer rounded-full bg-sunset-deep px-7 shadow-[inset_0_1px_2px_rgba(255,255,255,0.28),inset_0_-2px_4px_rgba(0,0,0,0.2)] text-base font-semibold text-white transition-colors hover:bg-sunset focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/50 disabled:cursor-wait disabled:opacity-70"
        >
          {isSubmitting ? "Joining..." : "Join the waitlist"}
        </button>
      </div>

      {emailError && (
        <p
          id={errorId}
          className="font-sans mt-2 px-2 text-sm text-orange-200"
          role="alert"
        >
          {emailError}
        </p>
      )}
    </form>
  );
}
