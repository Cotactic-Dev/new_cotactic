"use client";

import { useState } from "react";
import type { Home } from "@/content/types";

const control = "mt-2 block h-12 w-full min-w-0 rounded-xl border border-line-dark bg-navy-2 px-3 text-base";
const fields = [
  ["name", "text", "name"],
  ["phone", "tel", "tel"],
  ["email", "email", "email"],
  ["company", "text", "organization"],
] as const;

export function ContactForm({ form }: { form: Home["contact"]["form"] }) {
  const [submitted, setSubmitted] = useState(false);
  return (
    <form
      className="min-w-0 rounded-lg bg-night p-5 text-sm text-white sm:p-9 lg:col-span-6 lg:col-start-7"
      onChange={() => setSubmitted(false)}
      onSubmit={(event) => {
        event.preventDefault();
        event.currentTarget.reset();
        setSubmitted(true);
      }}
    >
      <label htmlFor="contact-goal">{form.goalLabel}</label>
      <select id="contact-goal" required defaultValue="" className={control}>
        <option value="" disabled>{form.goalPlaceholder}</option>
        {form.goals.map((goal) => <option key={goal}>{goal}</option>)}
      </select>
      <div className="my-6 grid gap-5 sm:grid-cols-2">
        {fields.map(([key, type, autoComplete]) => (
          <div key={key} className="min-w-0">
            <label htmlFor={`contact-${key}`}>{form[`${key}Label`]}</label>
            <input id={`contact-${key}`} type={type} autoComplete={autoComplete} required className={control} />
          </div>
        ))}
      </div>
      <label htmlFor="contact-consent" className="flex cursor-pointer items-start gap-3">
        <input id="contact-consent" type="checkbox" required className="mt-0.5 size-5 shrink-0 accent-gold" />
        {form.consent}
      </label>
      <button type="submit" className="mt-6 min-h-12 w-full cursor-pointer rounded-full bg-gold font-medium text-ink transition-colors hover:bg-white">
        {form.submit}
      </button>
      <p className="mt-3 text-center text-xs leading-relaxed text-fog">{form.privacy}</p>
      <p aria-live="polite" className="text-center text-base text-gold not-empty:mt-4">
        {submitted && form.demoNote}
      </p>
    </form>
  );
}
