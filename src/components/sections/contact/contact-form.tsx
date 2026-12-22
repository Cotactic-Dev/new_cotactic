"use client";

import { ChevronDown, ChevronLeft } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import type { Home, LeadQuestion } from "@/content/types";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

type Form = Home["contact"]["form"];
type Answers = Record<string, string>;

const control =
  "mt-2 block h-12 w-full min-w-0 rounded-lg border border-line-dark bg-navy-2 px-3 text-base text-white transition-colors focus:border-gold focus:outline-none aria-invalid:border-red-400";

const shown = (q: LeadQuestion, answers: Answers) => !q.when || q.when.values.includes(answers[q.when.field] ?? "");

/** Error text for one answer, or "" when it is fine (same rules as the plugin's form.js). */
function check(q: LeadQuestion, value: string, form: Form) {
  const v = value.trim();
  if (!v) return q.required ? form.required : "";
  if (q.type === "phone" && !/^[0-9]{9,10}$/.test(v.replace(/[-\s]/g, ""))) return form.phoneError;
  if (q.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return form.emailError;
  return "";
}

/**
 * Lead form as on cotactic.com (plugin "cotactic-form"): three steps (goal → business → contact), step 2's
 * questions follow the chosen service, PDPA consent on the last step. Submitting is UI-only for now.
 */
export function ContactForm({ form }: { form: Form }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [errors, setErrors] = useState<Answers>({});
  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState(false);
  const [done, setDone] = useState(false);
  const [direction, setDirection] = useState(1);
  const legend = useRef<HTMLLegendElement>(null);
  const reduced = usePrefersReducedMotion();

  const total = form.steps.length;
  const last = step === total - 1;
  const questions = form.steps[step].questions.filter((q) => shown(q, answers));

  const set = (key: string, value: string) => {
    setAnswers((a) => ({ ...a, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
    setDone(false);
  };

  const validate = () => {
    const found: Answers = {};
    for (const q of questions) {
      const message = check(q, answers[q.key] ?? "", form);
      if (message) found[q.key] = message;
    }
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) document.getElementById(`lead-${first}`)?.focus();
    return !first;
  };

  const go = (next: number) => {
    setDirection(next > step ? 1 : -1);
    setStep(next);
    // Move focus to the new step's title so keyboard and screen-reader users land on it.
    requestAnimationFrame(() => legend.current?.focus());
  };

  return (
    <form
      noValidate
      className="min-w-0 rounded-xl bg-navy p-5 text-sm text-white shadow-2xl shadow-navy/25 sm:p-9"
      onSubmit={(event) => {
        event.preventDefault();
        if (!last) {
          if (validate()) go(step + 1);
          return;
        }
        if (!validate()) return;
        if (!consent) return setConsentError(true);
        // TODO: post `answers` to the lead API (plugin: LeadCombo create_lead via admin-ajax) once it is wired.
        setDone(true);
        setAnswers({});
        setConsent(false);
        setDirection(-1);
        setStep(0);
      }}
    >
      {/* Progress: one bar per step + "Step n / total". */}
      <div aria-hidden className="mb-6 flex items-center gap-3">
        <div className="flex flex-1 gap-1.5">
          {form.steps.map((s, i) => (
            <span key={s.title} className="h-1 flex-1 overflow-hidden rounded-full bg-white/12">
              <span className={cn("block h-full origin-left rounded-full bg-gold transition-transform duration-500 ease-[var(--ease-expo)]", i <= step ? "scale-x-100" : "scale-x-0")} />
            </span>
          ))}
        </div>
        <span className="shrink-0 text-xs text-fog tabular-nums">
          {form.stepLabel.replace("{n}", String(step + 1)).replace("{total}", String(total))}
        </span>
      </div>

      <AnimatePresence mode="wait" initial={false} custom={direction}>
        <motion.fieldset
          key={step}
          custom={direction}
          initial={reduced ? { opacity: 0 } : { opacity: 0, x: direction * 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, x: direction * -24 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="min-w-0"
        >
          <legend ref={legend} tabIndex={-1} className="mb-5 font-sans text-lg font-semibold text-white outline-none">
            {form.steps[step].title}
          </legend>
          <div className={cn("grid gap-5", last && "sm:grid-cols-2")}>
            {questions.map((q) => (
              <Field key={q.key} q={q} value={answers[q.key] ?? ""} error={errors[q.key]} onChange={(v) => set(q.key, v)} />
            ))}
          </div>

          {last && (
            <div className="mt-6">
              <label htmlFor="lead-consent" className="flex cursor-pointer items-start gap-3">
                <input
                  id="lead-consent"
                  type="checkbox"
                  checked={consent}
                  aria-invalid={consentError || undefined}
                  aria-describedby={consentError ? "lead-consent-error" : undefined}
                  onChange={(e) => { setConsent(e.target.checked); setConsentError(false); }}
                  className="mt-0.5 size-5 shrink-0 accent-gold"
                />
                <span>{form.consent} <span aria-hidden className="text-red-400">*</span></span>
              </label>
              <a href={form.policyHref} target="_blank" rel="noopener" className="mt-2 ml-8 inline-block text-xs text-fog underline underline-offset-2 hover:text-gold">
                {form.policyLink}
              </a>
              {consentError && <p id="lead-consent-error" className="mt-2 ml-8 text-xs text-red-300">{form.consentError}</p>}
            </div>
          )}
        </motion.fieldset>
      </AnimatePresence>

      <div className="mt-7 flex items-center gap-3">
        {step > 0 && (
          <button
            type="button"
            aria-label={form.back}
            onClick={() => go(step - 1)}
            className="grid size-12 shrink-0 cursor-pointer place-items-center rounded-full border border-line-dark text-white transition-colors hover:border-gold hover:text-gold"
          >
            <ChevronLeft aria-hidden className="size-5" />
          </button>
        )}
        <button type="submit" className="btn-cotactic flex-1 cursor-pointer justify-center">
          {last ? form.submit : step === 0 ? form.start : form.next}
        </button>
      </div>
      <p className="mt-3 text-center text-xs leading-relaxed text-fog">{form.privacy}</p>
      <p aria-live="polite" className="text-center text-base text-gold not-empty:mt-4">{done && form.demoNote}</p>
    </form>
  );
}

function Field({ q, value, error, onChange }: { q: LeadQuestion; value: string; error?: string; onChange: (value: string) => void }) {
  const id = `lead-${q.key}`;
  const invalid = error ? true : undefined;
  const described = error ? `${id}-error` : undefined;
  return (
    <div className="min-w-0">
      <label htmlFor={id}>
        {q.label}
        {q.required && <span aria-hidden className="ml-0.5 text-red-400">*</span>}
      </label>
      {q.type === "choice" ? (
        <div className="relative">
          <select
            id={id}
            value={value}
            required={q.required}
            aria-invalid={invalid}
            aria-describedby={described}
            onChange={(e) => onChange(e.target.value)}
            className={cn(control, "cursor-pointer appearance-none pr-10", !value && "text-fog")}
          >
            <option value="" disabled>—</option>
            {q.choices?.map((choice) => <option key={choice} value={choice} className="text-white">{choice}</option>)}
          </select>
          <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-3 mt-1 size-4 -translate-y-1/2 text-fog" />
        </div>
      ) : (
        <input
          id={id}
          type={q.type === "phone" ? "tel" : q.type === "email" ? "email" : "text"}
          inputMode={q.type === "phone" ? "numeric" : undefined}
          autoComplete={{ full_name: "name", mobile_number: "tel", email: "email", job_position: "organization-title", company_name: "organization" }[q.key]}
          value={value}
          required={q.required}
          aria-invalid={invalid}
          aria-describedby={described}
          onChange={(e) => onChange(e.target.value)}
          className={control}
        />
      )}
      {error && <p id={`${id}-error`} className="mt-1.5 text-xs text-red-300">{error}</p>}
    </div>
  );
}
