"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { submitLead, type FormKey } from "@/lib/hubspot";

export interface FormField {
  name: string;
  type: string;
  label: string;
  required?: boolean;
  placeholder?: string;
  options?: (string | { value: string; label: string })[];
}

/** A lead form migrated from Webflow, submitting to HubSpot (src/lib/hubspot.ts). */
/** `preselect` checks a radio option from the URL hash, so links like /sales#enterprise arrive with it chosen. */
export function HubSpotForm({
  formKey,
  fields,
  submit,
  success,
  preselect,
}: {
  formKey: FormKey;
  fields: readonly FormField[];
  submit: string;
  success: string;
  preselect?: { field: string; byHash: Record<string, string> };
}) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (!preselect) return;
    const pick = () => {
      const value = preselect.byHash[window.location.hash.slice(1)];
      const el = value ? formRef.current?.querySelector<HTMLInputElement>(`input[name="${preselect.field}"][value="${value}"]`) : null;
      if (el) el.checked = true;
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, [preselect]);
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const values: Record<string, string> = {};
    for (const f of fields) values[f.name] = f.type === "checkbox" ? (data.get(f.name) ? "Yes" : "") : String(data.get(f.name) ?? "").trim();
    setState("busy");
    setError(null);
    const res = await submitLead(formKey, values, Object.fromEntries(fields.map((f) => [f.name, f.label])));
    if (res.ok) setState("done");
    else {
      setState("idle");
      setError(res.error);
    }
  }

  if (state === "done") {
    return (
      <p role="status" className="mt-8 inline-flex items-center gap-2 rounded-[14px] bg-paper px-5 py-4 text-[15px]">
        <Check className="size-4 text-orange" aria-hidden />
        {success || "Thank you! We'll be in touch shortly."}
      </p>
    );
  }

  const input = "h-11 w-full rounded-[10px] border border-surface/15 bg-white px-3.5 text-[15px] outline-none focus:border-surface/50";
  return (
    <form ref={formRef} onSubmit={onSubmit} className="mt-8 grid max-w-[640px] gap-4 sm:grid-cols-2">
      {fields.map((f) => {
        const fid = `${id}-${f.name}`;
        const full = ["textarea", "radio", "checkbox", "select"].includes(f.type) || f.name.toLowerCase().includes("website");
        const label = (
          <span className="text-[14px]">
            {f.label}
            {f.required ? <span className="text-orange-deep"> *</span> : <span className="text-surface/45"> (optional)</span>}
          </span>
        );
        if (f.type === "radio") {
          return (
            <fieldset key={f.name} className="flex flex-col gap-2 sm:col-span-2">
              <legend className="mb-2">{label}</legend>
              <div className="flex flex-wrap gap-2">
                {(f.options ?? []).map((o) => {
                  const v = typeof o === "string" ? o : o.value;
                  return (
                    <label
                      key={v}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-surface/15 px-4 py-2 text-[14px] has-[:checked]:border-surface has-[:checked]:bg-surface has-[:checked]:text-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-orange/60"
                    >
                      <input type="radio" name={f.name} value={v} required={f.required} className="sr-only" />
                      {typeof o === "string" ? o : o.label}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          );
        }
        if (f.type === "checkbox") {
          return (
            <label key={f.name} htmlFor={fid} className="flex items-start gap-2.5 text-[14px] text-surface/75 sm:col-span-2">
              <input id={fid} type="checkbox" name={f.name} required={f.required} className="mt-1 accent-orange" />
              <span>{f.label}</span>
            </label>
          );
        }
        return (
          <label key={f.name} htmlFor={fid} className={`flex flex-col gap-1.5 ${full ? "sm:col-span-2" : ""}`}>
            {label}
            {f.type === "textarea" ? (
              <textarea id={fid} name={f.name} required={f.required} placeholder={f.placeholder} rows={5} className={`${input} h-auto py-3`} />
            ) : f.type === "select" ? (
              <select id={fid} name={f.name} required={f.required} className={input}>
                {(f.options ?? []).map((o) => {
                  const v = typeof o === "string" ? o : o.value;
                  return (
                    <option key={v} value={v}>
                      {typeof o === "string" ? o : o.label}
                    </option>
                  );
                })}
              </select>
            ) : (
              <input id={fid} name={f.name} type={f.type} required={f.required} placeholder={f.placeholder} className={input} />
            )}
          </label>
        );
      })}
      {error && (
        <p role="alert" className="text-[14px] text-orange-deep sm:col-span-2">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={state === "busy"}
        className="h-11 cursor-pointer justify-self-start rounded-full bg-surface px-6 text-[15px] font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60 sm:col-span-2"
      >
        {state === "busy" ? "Sending…" : submit}
      </button>
    </form>
  );
}
