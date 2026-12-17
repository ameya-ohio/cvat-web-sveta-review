"use client";

import { useId, useState, type FormEvent } from "react";
import { Check } from "lucide-react";

/** Newsletter sign-up. Demo only: never submits; shows an inline confirmation. */
export function NewsletterForm() {
  const id = useId();
  const [consent, setConsent] = useState(false);
  const [showError, setShowError] = useState(false);
  const [done, setDone] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!consent) {
      setShowError(true);
      return;
    }
    setDone(true);
  }

  if (done) {
    return (
      <p role="status" className="mt-5 inline-flex items-center gap-2 text-[14px]">
        <Check className="size-4 text-orange" aria-hidden />
        Thanks — you&rsquo;re subscribed.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-5 flex flex-col gap-4" aria-label="Newsletter">
      <div className="flex h-11 items-center gap-1 rounded-full border border-white/15 p-1 pl-4 transition-colors focus-within:border-white/40 hover:border-white/30">
        <label htmlFor={`${id}-email`} className="sr-only">
          Email address
        </label>
        <input
          id={`${id}-email`}
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="Email address"
          className="h-full min-w-0 flex-1 bg-transparent text-[14px] text-white outline-none placeholder:text-white/40"
        />
        <button
          type="submit"
          className="h-9 shrink-0 cursor-pointer rounded-full bg-white px-4 text-[13px] font-medium text-surface transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-orange/60 focus-visible:outline-none"
        >
          Subscribe
        </button>
      </div>

      <label className="flex cursor-pointer items-start gap-2.5">
        <input
          type="checkbox"
          name="consent"
          checked={consent}
          onChange={(e) => {
            setConsent(e.target.checked);
            if (e.target.checked) setShowError(false);
          }}
          aria-invalid={showError || undefined}
          className="mt-0.5 size-4 shrink-0 cursor-pointer accent-[#ff7300]"
        />
        <span className="text-[12px] leading-[18px] text-white/55">
          By ticking this box, I agree to the processing of my personal data in accordance with the{" "}
          <a href="/privacy-policy" className="text-white underline decoration-white/30 underline-offset-2 hover:decoration-white">
            Privacy Policy
          </a>{" "}
          and consent to receive marketing emails from CVAT.ai Corporation. I understand that I can unsubscribe at any
          time.
        </span>
      </label>
      {showError && (
        <p role="alert" className="-mt-2 pl-[26px] text-[12px] text-orange">
          Please tick the box to subscribe.
        </p>
      )}
    </form>
  );
}
