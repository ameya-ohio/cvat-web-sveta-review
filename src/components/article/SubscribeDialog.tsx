"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { Check, X } from "lucide-react";
import { submitLead } from "@/lib/hubspot";

/*
 * The article's Subscribe button and the newsletter popup it opens. Built on
 * <dialog>, so Escape, focus trapping and the backdrop come from the browser.
 * Signups go to HubSpot (the "newsletter" form in src/lib/hubspot.ts).
 */
export function SubscribeDialog({ className, label = "Subscribe" }: { className?: string; label?: string }) {
  const id = useId();
  const ref = useRef<HTMLDialogElement>(null);
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  const open = () => {
    setError(null);
    if (state !== "done") setState("idle");
    ref.current?.showModal();
  };
  const close = () => ref.current?.close();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (!data.get("consent")) {
      setError("Please tick the box to subscribe.");
      return;
    }
    setState("busy");
    setError(null);
    const res = await submitLead("newsletter", { email: String(data.get("email") ?? "").trim() });
    if (res.ok) setState("done");
    else {
      setState("idle");
      setError(res.error);
    }
  }

  return (
    <>
      <button type="button" onClick={open} className={className}>
        {label}
      </button>
      <dialog
        ref={ref}
        aria-labelledby={`${id}-title`}
        onClick={(e) => e.target === ref.current && close()}
        className="m-auto w-[min(440px,calc(100vw-32px))] rounded-[16px] bg-white p-0 text-surface shadow-[0_24px_64px_rgba(26,26,26,0.18)] backdrop:bg-surface/40 backdrop:backdrop-blur-[2px]"
      >
        <div className="relative p-7">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute top-4 right-4 grid size-8 cursor-pointer place-items-center rounded-full text-surface/55 transition-colors hover:bg-paper hover:text-surface"
          >
            <X className="size-4" aria-hidden />
          </button>
          <p className="text-[12px] font-light text-surface/55">The CVAT newsletter</p>
          <h2 id={`${id}-title`} className="mt-2 pr-8 text-[22px] leading-[1.25] font-normal tracking-[-0.01em]">
            Annotation insights and product updates, once a month.
          </h2>

          {state === "done" ? (
            <p role="status" className="mt-6 inline-flex items-center gap-2 text-[15px] font-light">
              <Check className="size-4 text-orange" aria-hidden />
              Thanks, you&rsquo;re subscribed.
            </p>
          ) : (
            <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
              <label htmlFor={`${id}-email`} className="sr-only">
                Email address
              </label>
              <input
                id={`${id}-email`}
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="Email address"
                className="h-11 w-full rounded-[10px] border border-surface/15 bg-white px-3.5 text-[15px] font-light outline-none focus:border-surface/50"
              />
              <label htmlFor={`${id}-consent`} className="flex cursor-pointer items-start gap-2.5">
                <input id={`${id}-consent`} type="checkbox" name="consent" className="mt-0.5 size-4 shrink-0 cursor-pointer accent-[#ff7300]" />
                <span className="text-[12px] leading-[18px] font-light text-surface/60">
                  By ticking this box, I agree to the processing of my personal data in accordance with the{" "}
                  <a href="/privacy" className="underline decoration-surface/30 underline-offset-2 hover:decoration-surface">
                    Privacy Policy
                  </a>{" "}
                  and consent to receive marketing emails from CVAT.ai Corporation. I understand that I can unsubscribe at any time.
                </span>
              </label>
              {error && (
                <p role="alert" className="text-[13px] text-orange-deep">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={state === "busy"}
                className="mt-1 h-11 cursor-pointer rounded-full bg-surface text-[15px] font-light text-white transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {state === "busy" ? "Subscribing…" : "Subscribe"}
              </button>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
