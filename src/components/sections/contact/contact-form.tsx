"use client";

import { ChevronDown, ChevronLeft, ShieldCheck } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { site } from "@/content/site";
import type { Home, LeadQuestion } from "@/content/types";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

type Form = Home["contact"]["form"];
type Answers = Record<string, string>;

const FADE = 0.4; // s, intro fade
const MOVE = 0.9; // s, form glide to/from the centre

const shown = (q: LeadQuestion, answers: Answers) => !q.when || q.when.values.includes(answers[q.when.field] ?? "");

/** Error text for one answer, or "" when it is fine (same rules as the plugin's form.js). */
function check(q: LeadQuestion, value: string, form: Form) {
  const v = value.trim();
  if (!v) return q.required ? form.required : "";
  if (q.type === "phone" && !/^[0-9]{9,10}$/.test(v.replace(/[-\s]/g, ""))) return form.phoneError;
  if (q.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return form.emailError;
  return "";
}

const goldButton =
  "cursor-pointer rounded-full bg-[linear-gradient(90deg,#FED312_0%,#FFB010_100%)] px-6 font-display text-base text-navy uppercase transition-shadow hover:bg-[linear-gradient(90deg,#FFB010_0%,#FED312_100%)] hover:motion-safe:animate-[ctf-pulse_1.5s_ease_infinite]";

/**
 * Lead form styled like cotactic.com (plugin "cotactic-form"): step 1 is one white pill with the gold
 * "consult us" button inside it; steps 2–3 are white floating-label cards; under the form, a privacy line
 * and "reveal the number / chat on LINE". Questions in step 2 follow the chosen service. UI-only (mockup).
 *
 * Layout follows the live hero: on step 1 the section's intro (heading, body, call/LINE) sits beside the
 * form; from step 2 the intro fades away and the form moves to the centre on its own, until the visitor
 * goes back to step 1.
 */
export function ContactForm({ form, intro }: { form: Form; intro: ReactNode }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [errors, setErrors] = useState<Answers>({});
  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState(false);
  const [done, setDone] = useState(false);
  const [direction, setDirection] = useState(1);
  const [phone, setPhone] = useState(false);
  const legend = useRef<HTMLLegendElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  const total = form.steps.length;
  const first = step === 0;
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
    const bad = Object.keys(found)[0];
    if (bad) document.getElementById(`lead-${bad}`)?.focus();
    return !bad;
  };

  const go = (next: number) => {
    setDirection(next > step ? 1 : -1);
    setStep(next);
    if (next === 0) {
      setCentered(false);
      setShift(0);
    }
    requestAnimationFrame(() => legend.current?.focus({ preventScroll: true }));
  };

  // Focus mode, in two beats so nothing rushes: leaving step 1, the intro fades out first (FADE), then the
  // form glides to the centre (MOVE, a pure translateX so its contents never stretch). Coming back, the form
  // glides back first and the intro fades in behind it.
  const [centered, setCentered] = useState(false);
  const [shift, setShift] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (first || centered) return; // going back to step 1 un-centres in go()
    const timer = window.setTimeout(() => {
      const grid = root.current;
      const box = panel.current;
      if (!grid || !box) return;
      if (window.matchMedia("(min-width: 64rem)").matches) {
        const style = getComputedStyle(grid);
        const rect = grid.getBoundingClientRect();
        const left = rect.left + parseFloat(style.paddingLeft);
        const width = rect.width - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
        const own = box.getBoundingClientRect();
        setShift(left + width / 2 - (own.left + own.width / 2));
      }
      setCentered(true);
      // Bring the whole contact section to the top so the form fills the screen on its own.
      const section = grid.closest("section") ?? grid;
      const top = section.getBoundingClientRect().top;
      if (Math.abs(top) > 2) window.scrollBy({ top, behavior: reduced ? "auto" : "smooth" });
    }, reduced ? 0 : FADE * 1000);
    return () => window.clearTimeout(timer);
  }, [first, centered, reduced]);

  const introShown = first && !centered;

  return (
    <div ref={root} data-lead-focus={!first} className="container-page grid w-full gap-10 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
      {/* Intro stays in the DOM (it labels the section) but fades out and collapses from step 2. */}
      <motion.div
        initial={false}
        animate={introShown ? { opacity: 1, display: "block" } : { opacity: 0, transitionEnd: { display: "none" } }}
        transition={{ duration: reduced ? 0 : FADE, delay: introShown && !reduced ? MOVE * 0.6 : 0, ease: "easeInOut" }}
        aria-hidden={!first || undefined}
        inert={!first}
        className="lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:self-center"
      >
        {intro}
      </motion.div>
      <motion.div
        ref={panel}
        initial={false}
        animate={{ x: centered ? shift : 0 }}
        transition={{ duration: reduced ? 0 : MOVE, ease: [0.65, 0, 0.35, 1] }}
        className="min-w-0 lg:col-span-7 lg:col-start-6 lg:row-start-1"
      >
    <div className="min-w-0 rounded-xl bg-navy p-5 text-sm text-white shadow-2xl shadow-navy/25 sm:p-8">
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          if (!last) {
            if (validate()) go(step + 1);
            return;
          }
          if (!validate()) return;
          if (!consent) return setConsentError(true);
          // Mockup: nothing is sent. Later: post the visible answers to the lead API (plugin: LeadCombo).
          setDone(true);
          setAnswers({});
          setConsent(false);
          go(0);
        }}
      >
        {!first && (
          <div aria-hidden className="mb-5 flex items-center gap-3">
            <div className="flex flex-1 gap-1.5">
              {form.steps.map((s, i) => (
                <span key={s.title} className="h-1 flex-1 overflow-hidden rounded-full bg-white/15">
                  <span className={cn("block h-full origin-left rounded-full bg-gold transition-transform duration-500 ease-[var(--ease-expo)]", i <= step ? "scale-x-100" : "scale-x-0")} />
                </span>
              ))}
            </div>
            <span className="shrink-0 text-xs text-fog tabular-nums">{form.stepLabel.replace("{n}", String(step + 1)).replace("{total}", String(total))}</span>
          </div>
        )}

        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.fieldset
            key={step}
            initial={reduced ? { opacity: 0 } : { opacity: 0, x: direction * 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, x: direction * -24 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="min-w-0"
          >
            <legend ref={legend} tabIndex={-1} className={cn("font-sans font-semibold outline-none", first ? "sr-only" : "mb-4 text-lg")}>
              {form.steps[step].title}
            </legend>

            {first ? (
              // Step 1: the goal select and the button share one white pill (button drops below on phones).
              <div className="relative">
                <Field q={questions[0]} value={answers[questions[0].key] ?? ""} error={errors[questions[0].key]} onChange={(v) => set(questions[0].key, v)} pill />
                <button type="submit" className={cn(goldButton, "mt-3 h-12 w-full sm:absolute sm:top-1.5 sm:right-1.5 sm:mt-0 sm:w-auto sm:px-7")}>
                  {form.start}
                </button>
              </div>
            ) : (
              <div className={cn("grid gap-2.5", last && "sm:grid-cols-2")}>
                {questions.map((q) => (
                  <Field key={q.key} q={q} value={answers[q.key] ?? ""} error={errors[q.key]} onChange={(v) => set(q.key, v)} />
                ))}
              </div>
            )}

            {last && (
              <div className="mt-4">
                <label htmlFor="lead-consent" className="flex cursor-pointer items-center gap-2 text-sm">
                  <input
                    id="lead-consent"
                    type="checkbox"
                    checked={consent}
                    aria-invalid={consentError || undefined}
                    aria-describedby={consentError ? "lead-consent-error" : undefined}
                    onChange={(e) => { setConsent(e.target.checked); setConsentError(false); }}
                    className="size-[18px] shrink-0 cursor-pointer accent-gold"
                  />
                  <span>{form.consent} <span aria-hidden className="text-red-400">*</span></span>
                </label>
                <a href={form.policyHref} target="_blank" rel="noopener" className="mt-1 ml-[26px] inline-block text-xs text-gold underline hover:text-[#FFB010]">
                  {form.policyLink}
                </a>
                {consentError && <p id="lead-consent-error" className="mt-1.5 ml-[26px] text-xs text-red-300">{form.consentError}</p>}
              </div>
            )}
          </motion.fieldset>
        </AnimatePresence>

        {!first && (
          <div className="mt-3 flex items-center gap-2.5">
            <button
              type="button"
              aria-label={form.back}
              onClick={() => go(step - 1)}
              className="grid h-12 w-14 shrink-0 cursor-pointer place-items-center rounded-full bg-[linear-gradient(90deg,#FED312_0%,#FFB010_100%)] text-navy"
            >
              <ChevronLeft aria-hidden className="size-5" strokeWidth={2.5} />
            </button>
            <button type="submit" className={cn(goldButton, "h-12 flex-1")}>{last ? form.submit : form.next}</button>
          </div>
        )}
        <p aria-live="polite" className="text-center text-base text-gold not-empty:mt-4">{done && form.demoNote}</p>
      </form>

      {/* Under the form, as on the live site: privacy promise left, phone / LINE right. */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs">
        <p className="flex items-center gap-1.5 font-semibold tracking-wide uppercase">
          <ShieldCheck aria-hidden className="size-4 shrink-0 fill-[#43a047] text-white" />
          {form.privacy}
        </p>
        <p className="flex items-center gap-1.5 font-semibold">
          {phone ? (
            <a href={site.phone.href} className="text-gold underline underline-offset-2">{site.phone.display}</a>
          ) : (
            <button type="button" onClick={() => setPhone(true)} className="cursor-pointer text-gold underline underline-offset-2">{form.revealPhone}</button>
          )}
          <span className="text-white/80">{form.or}</span>
          <a href={site.line.href} target="_blank" rel="noopener" className="text-[#06C755] underline underline-offset-2">{form.line}</a>
        </p>
      </div>
    </div>
      </motion.div>
    </div>
  );
}

/**
 * White card with a floating label (plugin style): the label sits in the middle as a placeholder and moves to
 * the top once the field has a value or focus. `pill` = the rounded step-1 bar with room for the button.
 */
function Field({ q, value, error, onChange, pill = false }: { q: LeadQuestion; value: string; error?: string; onChange: (value: string) => void; pill?: boolean }) {
  const id = `lead-${q.key}`;
  const invalid = error ? true : undefined;
  const described = error ? `${id}-error` : undefined;
  const filled = value !== "";
  const box = cn(
    "group relative h-[60px] bg-white text-navy transition-shadow focus-within:ring-2 focus-within:ring-gold",
    pill ? "rounded-full sm:pr-52" : "rounded-2xl",
    error && "ring-2 ring-red-500 focus-within:ring-red-500",
  );
  // Floating label: middle when empty (choice) or empty + unfocused (text), small at the top otherwise.
  const label = cn(
    "pointer-events-none absolute left-5 text-[#838486] transition-all duration-150",
    q.type === "choice"
      ? filled ? "top-2 text-xs" : "top-1/2 -translate-y-1/2 text-base"
      : "top-1/2 -translate-y-1/2 text-base peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-xs",
    pill && filled && "sr-only",
  );
  const field = "peer absolute inset-0 size-full rounded-[inherit] bg-transparent px-5 text-base text-navy outline-none";

  return (
    <div className="min-w-0">
      <div className={box}>
        {q.type === "choice" ? (
          <>
            <select
              id={id}
              value={value}
              aria-invalid={invalid}
              aria-describedby={described}
              onChange={(e) => onChange(e.target.value)}
              className={cn(field, "cursor-pointer appearance-none pr-12", filled && !pill ? "pt-5" : "", !filled && "text-transparent")}
            >
              <option value="" disabled hidden />
              {q.choices?.map((choice) => <option key={choice} value={choice} className="text-navy">{choice}</option>)}
            </select>
            <ChevronDown aria-hidden className={cn("pointer-events-none absolute top-1/2 size-5 -translate-y-1/2 text-navy", pill ? "right-5 sm:right-56" : "right-4")} strokeWidth={2.5} />
          </>
        ) : (
          <input
            id={id}
            type={q.type === "phone" ? "tel" : q.type === "email" ? "email" : "text"}
            inputMode={q.type === "phone" ? "numeric" : undefined}
            autoComplete={{ full_name: "name", mobile_number: "tel", email: "email", job_position: "organization-title", company_name: "organization" }[q.key]}
            placeholder=" "
            value={value}
            aria-invalid={invalid}
            aria-describedby={described}
            onChange={(e) => onChange(e.target.value)}
            className={cn(field, "pt-5 font-semibold")}
          />
        )}
        <label htmlFor={id} className={label}>
          {q.label}
          {q.required && <span aria-hidden className="ml-0.5 text-red-500">*</span>}
        </label>
      </div>
      {error && <p id={`${id}-error`} className="mt-1 ml-2 text-[11px] text-red-300">{error}</p>}
    </div>
  );
}
