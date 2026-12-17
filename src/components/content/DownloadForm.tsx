"use client";

import { useId, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { submitLead } from "@/lib/hubspot";

/*
 * Gate for a downloadable playbook, with the fields the Webflow form had.
 * Submissions go to HubSpot (the "playbook" form in src/lib/hubspot.ts).
 */
export function DownloadForm({ playbook, next }: { playbook: string; next: string }) {
  const id = useId();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    if (data["terms"] !== "yes") {
      setError("Please accept the Privacy Policy to continue.");
      return;
    }
    setBusy(true);
    setError(null);
    const res = await submitLead(
      "playbook",
      {
        name: String(data["name"] ?? ""),
        email: String(data["email"] ?? ""),
        company: String(data["company"] ?? ""),
        playbook,
        marketing: data["marketing"] === "yes" ? "Yes" : "No",
      },
      { playbook: "Playbook", marketing: "Marketing emails" },
    );
    if (!res.ok) {
      setBusy(false);
      setError(res.error);
      return;
    }
    router.push(next);
  }

  const field = "h-11 w-full rounded-[10px] border border-surface/15 bg-white px-3.5 text-[15px] outline-none focus:border-surface/50";
  return (
    <form onSubmit={onSubmit} className="mt-8 flex max-w-[480px] flex-col gap-4">
      <label className="flex flex-col gap-1.5 text-[14px]">
        Name
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="flex flex-col gap-1.5 text-[14px]">
        Work email
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label className="flex flex-col gap-1.5 text-[14px]">
        Company
        <input name="company" autoComplete="organization" className={field} />
      </label>
      <label htmlFor={`${id}-terms`} className="flex items-start gap-2.5 text-[14px] text-surface/75">
        <input id={`${id}-terms`} type="checkbox" name="terms" value="yes" className="mt-1 accent-orange" />
        <span>
          Sure, CVAT can handle my personal data, as described in the{" "}
          <a href="/privacy" className="underline decoration-surface/30 underline-offset-2">
            Privacy Policy
          </a>
          .
        </span>
      </label>
      <label className="flex items-start gap-2.5 text-[14px] text-surface/75">
        <input type="checkbox" name="marketing" value="yes" className="mt-1 accent-orange" />
        <span>Send me product news and annotation tips by email.</span>
      </label>
      {error && (
        <p role="alert" className="text-[14px] text-orange-deep">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={busy}
        className="mt-2 h-11 cursor-pointer self-start rounded-full bg-surface px-6 text-[15px] font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {busy ? "Sending…" : "Download"}
      </button>
    </form>
  );
}
