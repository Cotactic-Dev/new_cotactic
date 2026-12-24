"use client";

import { AlertTriangle, ArrowRight, CheckCircle2, Globe, Loader2, RotateCcw, Search } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { LeadQuestion, SeoContent } from "@/content/types";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

type Copy = SeoContent["checker"];
type Phase = "idle" | "checking" | "done";

/** Mockup sample result, shown whatever URL is entered (and labelled as a sample). Issues per category. */
const SAMPLE = { score: 68, issues: [3, 2, 1, 0] };
const STEP_MS = 1600; // mockup pace; the real check takes 10-30 s, which the questions fill

/** "example.com", "www.example.com/page", "https://…" → hostname, or "" when it is not a plausible site address. */
function hostOf(value: string) {
  const raw = value.trim();
  if (!raw) return "";
  try {
    const url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    return /^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(url.hostname) ? url.hostname : "";
  } catch {
    return "";
  }
}

/**
 * Free SEO check, MOCKUP. The flow is real (validate the URL → step through the four categories → result), but no
 * site is fetched: the result is a fixed sample with a visible "sample" notice. The real audit (PageSpeed Insights
 * + our own on-page / AI-readiness checks + lead capture) replaces `run` later.
 *
 * While the check runs the visitor answers short qualifying questions (the cotactic-form plugin's SEO questions),
 * one tap each or "skip"; the result appears once both the check and the questions are done. Later the URL +
 * answers go to the lead API as soon as the questions end, before any contact details.
 */
export function SeoChecker({ t, questions }: { t: Copy; questions: LeadQuestion[] }) {
  const [value, setValue] = useState("");
  const [host, setHost] = useState("");
  const [error, setError] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [step, setStep] = useState(0);
  const [checked, setChecked] = useState(false);
  const [asked, setAsked] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const reduced = usePrefersReducedMotion();
  const input = useRef<HTMLInputElement>(null);
  const result = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (phase !== "checking") return;
    if (step >= t.categories.length) return;
    const timer = window.setTimeout(() => {
      if (step + 1 >= t.categories.length) setChecked(true);
      setStep(step + 1);
    }, reduced ? 150 : STEP_MS);
    return () => window.clearTimeout(timer);
  }, [phase, step, t.categories.length, reduced]);

  const view: Phase = phase === "checking" && checked && asked >= questions.length ? "done" : phase;

  useEffect(() => {
    if (view === "done") result.current?.focus({ preventScroll: true });
  }, [view]);

  const answer = (key: string, choice: string | null) => {
    if (choice) setAnswers((a) => ({ ...a, [key]: choice }));
    setAsked((n) => n + 1);
  };

  const run = (event: React.FormEvent) => {
    event.preventDefault();
    const h = hostOf(value);
    if (!h) {
      setError(true);
      input.current?.focus();
      return;
    }
    setError(false);
    setHost(h);
    setStep(0);
    setChecked(false);
    setAsked(0);
    setAnswers({});
    setPhase("checking");
  };

  const reset = () => {
    setPhase("idle");
    setValue("");
    requestAnimationFrame(() => input.current?.focus());
  };

  const total = SAMPLE.issues.reduce((a, b) => a + b, 0);
  const ring = 2 * Math.PI * 52;

  return (
    <div className="relative overflow-hidden rounded-[32px] bg-[linear-gradient(140deg,#163E71_0%,#041936_70%)] p-6 text-white shadow-2xl shadow-navy/30 sm:p-10 lg:p-14">
      <div aria-hidden className="absolute -top-24 -right-24 size-80 rounded-full bg-gold/15 blur-[90px]" />

      <AnimatePresence mode="wait" initial={false}>
        {view === "idle" && (
          <motion.div key="idle" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.4 }} className="relative mx-auto max-w-3xl text-center">
            <p className="eyebrow mb-4 text-gold">{t.eyebrow}</p>
            <h2 id="seo-check-title" className="text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.25] text-balance text-white">{t.heading}</h2>
            <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-fog">{t.body}</p>
            <form noValidate onSubmit={run} className="mt-10">
              <div className={cn("relative flex items-center rounded-full bg-white p-1.5 pl-5 text-navy transition-shadow focus-within:ring-2 focus-within:ring-gold", error && "ring-2 ring-red-500")}>
                <Search aria-hidden className="hidden size-5 shrink-0 text-stone sm:block" />
                <label htmlFor="seo-check-url" className="sr-only">{t.label}</label>
                <input
                  ref={input}
                  id="seo-check-url"
                  type="text"
                  inputMode="url"
                  autoComplete="url"
                  placeholder={t.placeholder}
                  value={value}
                  aria-invalid={error || undefined}
                  aria-describedby={error ? "seo-check-error" : undefined}
                  onChange={(e) => { setValue(e.target.value); setError(false); }}
                  className="h-12 min-w-0 flex-1 bg-transparent px-3 text-base outline-none placeholder:text-[#9aa3ad]"
                />
                <button type="submit" className="btn-cotactic h-12 shrink-0 px-6 text-sm sm:px-8">{t.start}</button>
              </div>
              {error && <p id="seo-check-error" className="mt-2 text-left text-sm text-red-300 sm:pl-6">{t.invalid}</p>}
            </form>
            <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/80">
              {t.promises.map((p) => (
                <li key={p} className="flex items-center gap-1.5"><CheckCircle2 aria-hidden className="size-4 text-gold" />{p}</li>
              ))}
            </ul>
          </motion.div>
        )}

        {view === "checking" && (
          <motion.div key="checking" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.4 }} className="relative grid gap-8 lg:grid-cols-12 lg:gap-12">
            <h2 id="seo-check-title" className="sr-only">{t.heading}</h2>
            {/* Progress of the (mock) check. */}
            <div className="lg:col-span-5">
              <p role="status" className="flex items-center gap-3 font-semibold sm:text-lg">
                <Globe aria-hidden className="size-5 shrink-0 text-gold" />
                <span className="[overflow-wrap:anywhere]">{t.checking.replace("{url}", host)}</span>
              </p>
              <div aria-hidden className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10">
                <motion.div className="h-full rounded-full bg-gold" initial={{ width: "4%" }} animate={{ width: `${Math.max(4, (step / t.categories.length) * 100)}%` }} transition={{ duration: 0.5 }} />
              </div>
              <ol className="mt-6 hidden gap-2 lg:grid">
                {t.categories.map((c, i) => (
                  <li key={c} className={cn("flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-colors", i < step ? "bg-white/[0.06]" : i === step ? "bg-white/[0.03]" : "text-white/40")}>
                    {i < step ? <CheckCircle2 aria-hidden className="size-4 shrink-0 text-gold" /> : i === step ? <Loader2 aria-hidden className="size-4 shrink-0 animate-spin" /> : <span aria-hidden className="size-4 shrink-0 rounded-full border border-white/25" />}
                    {c}
                  </li>
                ))}
              </ol>
            </div>

            {/* Qualifying questions while waiting, one at a time. */}
            <div className="rounded-[24px] bg-white p-5 text-navy sm:p-7 lg:col-span-7">
              <AnimatePresence mode="wait" initial={false}>
                {asked < questions.length ? (
                  <motion.fieldset
                    key={questions[asked].key}
                    initial={reduced ? { opacity: 0 } : { opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, x: -24 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="min-w-0"
                  >
                    <p className="text-sm text-stone">{t.questionsIntro}</p>
                    <div className="mt-4 flex items-baseline justify-between gap-4">
                      <legend className="text-lg font-semibold sm:text-xl">{questions[asked].label}</legend>
                      <span className="shrink-0 text-xs text-stone tabular-nums">{t.questionCount.replace("{n}", String(asked + 1)).replace("{total}", String(questions.length))}</span>
                    </div>
                    <div className="mt-5 grid grid-cols-2 gap-2">
                      {questions[asked].choices?.map((choice) => (
                        <button
                          key={choice}
                          type="button"
                          onClick={() => answer(questions[asked].key, choice)}
                          className={cn(
                            "min-h-12 cursor-pointer rounded-xl border px-3 py-2 text-left text-[13px] leading-snug sm:text-sm transition-colors hover:border-navy hover:bg-gold/30",
                            answers[questions[asked].key] === choice ? "border-navy bg-gold" : "border-line",
                          )}
                        >
                          {choice}
                        </button>
                      ))}
                    </div>
                    <button type="button" onClick={() => answer(questions[asked].key, null)} className="mt-4 cursor-pointer text-sm text-stone underline underline-offset-4 hover:text-navy">{t.skip}</button>
                  </motion.fieldset>
                ) : (
                  <motion.p key="wait" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex min-h-48 items-center justify-center gap-3 text-center font-semibold">
                    <Loader2 aria-hidden className="size-5 animate-spin text-navy" />
                    {t.waiting}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {view === "done" && (
          <motion.div key="done" ref={result} tabIndex={-1} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.5 }} className="relative outline-none">
            <h2 id="seo-check-title" className="sr-only">{t.heading}</h2>
            <p className="mb-8 flex items-start gap-2.5 rounded-2xl bg-gold px-5 py-3 text-sm font-semibold text-navy">
              <AlertTriangle aria-hidden className="mt-0.5 size-4 shrink-0" />
              {t.sample}
            </p>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div className="flex items-center gap-4 sm:gap-6 lg:col-span-5">
                <div className="relative size-24 shrink-0 sm:size-36">
                  <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden>
                    <circle cx="60" cy="60" r="52" fill="none" stroke="rgb(255 255 255 / 0.1)" strokeWidth="10" />
                    <motion.circle
                      cx="60" cy="60" r="52" fill="none" stroke="#FED312" strokeWidth="10" strokeLinecap="round"
                      strokeDasharray={ring}
                      initial={{ strokeDashoffset: ring }}
                      animate={{ strokeDashoffset: ring * (1 - SAMPLE.score / 100) }}
                      transition={{ duration: reduced ? 0 : 1.2, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </svg>
                  <span className="absolute inset-0 grid place-items-center font-display text-3xl tabular-nums sm:text-4xl">{SAMPLE.score}</span>
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-fog">{t.score}</p>
                  <p className="mt-1 text-base font-semibold [overflow-wrap:anywhere] sm:text-xl">{host}</p>
                  <p className="mt-2 text-sm text-red-300">{t.issues.replace("{n}", String(total))}</p>
                </div>
              </div>
              <ul className="grid gap-2 lg:col-span-7">
                {t.categories.map((c, i) => (
                  <li key={c} className="flex items-center justify-between gap-4 rounded-xl bg-white/[0.05] px-5 py-3 text-sm">
                    <span className="text-white/85">{c}</span>
                    {SAMPLE.issues[i] ? (
                      <span className="shrink-0 font-semibold text-red-300">{t.issues.replace("{n}", String(SAMPLE.issues[i]))}</span>
                    ) : (
                      <span className="shrink-0 font-semibold text-emerald-300">{t.pass}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 border-t border-line-dark pt-6">
              <p className="text-sm font-semibold text-white">{t.findingsTitle}</p>
              <ul className="mt-3 grid gap-2 text-sm text-fog sm:grid-cols-2">
                {t.findings.map((f) => (
                  <li key={f} className="flex items-start gap-2"><AlertTriangle aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />{f}</li>
                ))}
              </ul>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="btn-cotactic">{t.cta}<ArrowRight aria-hidden className="size-4" /></a>
              <button type="button" onClick={reset} className="btn-ghost cursor-pointer"><RotateCcw aria-hidden className="size-4" />{t.again}</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
