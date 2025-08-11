
"use client";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";

export default function CriticalWindow() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 100, damping: 30, mass: 0.2 });
  const scale712 = useTransform(smooth, [0, 0.18, 0.35], [1, 1.1, 1.45]);
  const elevate712 = useTransform(smooth, [0.12, 0.35], [0, -28]);
  const glow712 = useTransform(smooth, [0.12, 0.35], [0, 1]);
  const fadeOthers = useTransform(smooth, [0.08, 0.25], [1, 0.25]);
  const blurOthers = useTransform(smooth, [0.12, 0.25], [0, 6]);
  const detailOpacity = useTransform(smooth, [0.35, 0.5], [0, 1]);
  const detailTranslate = useTransform(smooth, [0.35, 0.5], [40, 0]);

  return (
    <section ref={ref} className="relative w-full bg-neutral-50 text-neutral-900">
      <div className="h-[260vh]">
        <div className="sticky top-0 z-10 mx-auto max-w-6xl px-6 pt-20 pb-10">
          <header className="text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              Most Parents Miss This <span className="relative inline-block">
                <span className="relative z-[1] font-extrabold">Critical Window</span>
                <motion.span
                  style={{ scaleX: useTransform(smooth, [0, 0.1], [0, 1]) }}
                  className="absolute left-0 right-0 -bottom-1 h-2 origin-left rounded-full bg-rose-500/80"
                />
              </span>
            </h2>
          </header>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <motion.div style={{ opacity: fadeOthers, filter: blurOthers.to((v:number)=>`blur(${v}px)`) }} className="group rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
              <AgeCard ageLabel="0–2" emoji="🍼" caption="Forming safety" />
            </motion.div>
            <motion.div style={{ opacity: fadeOthers, filter: blurOthers.to((v:number)=>`blur(${v}px)`) }} className="group rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
              <AgeCard ageLabel="2–7" emoji="🧠" caption="Stories start" />
            </motion.div>
            <motion.div style={{ scale: scale712, y: elevate712 }} className="relative rounded-2xl border border-neutral-200 bg-white p-4 shadow-lg ring-1 ring-black/5">
              <AgeCard ageLabel="7–12" emoji="🎯" caption="Beliefs lock in" />
              <motion.div style={{ opacity: glow712 }} className="pointer-events-none absolute inset-0 -z-10 rounded-3xl bg-amber-300/20 blur-2xl" />
            </motion.div>
            <motion.div style={{ opacity: fadeOthers, filter: blurOthers.to((v:number)=>`blur(${v}px)`) }} className="group rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
              <AgeCard ageLabel="12–Adult" emoji="🧩" caption="Identity calcifies" />
            </motion.div>
          </div>
        </div>
        <div className="sticky top-0 z-0 flex min-h-screen items-center">
          <motion.div style={{ opacity: detailOpacity, y: detailTranslate }} className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 sm:grid-cols-2">
            <div className="relative">
              <div className="aspect-[4/5] w-full rounded-3xl bg-gradient-to-br from-amber-50 to-amber-100 p-6 shadow-xl ring-1 ring-amber-200">
                <div className="flex h-full flex-col items-center justify-center gap-4">
                  <div className="text-8xl">🎯</div>
                  <h3 className="text-3xl font-semibold">Ages 7–12</h3>
                  <p className="text-center text-neutral-700">The pattern‑locking years: kids learn rules about who they are, how capable they are, and what is "for them."</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <h4 className="text-2xl font-semibold">Why this window matters</h4>
              <ul className="mt-4 space-y-3 text-neutral-700">
                <li className="leading-relaxed"><strong>Meaning‑making explodes:</strong> school feedback, friends, and small wins/losses turn into identity statements.</li>
                <li className="leading-relaxed"><strong>RAS gets trained:</strong> attention filters start favoring evidence that matches the child’s current story.</li>
                <li className="leading-relaxed"><strong>Beliefs become rules:</strong> “I’m not sporty,” “I’m bad at maths,” or “people like me when I help.”</li>
              </ul>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <InfoChip title="Micro‑wins → identity" subtitle="Stack confidence daily" />
                <InfoChip title="Language hygiene" subtitle="Name effort, not talent" />
                <InfoChip title="Emotional modeling" subtitle="Calm co‑regulation" />
                <InfoChip title="Stretch reps" subtitle="Safe challenge & feedback" />
              </div>
              <div className="mt-8">
                <button className="rounded-2xl bg-neutral-900 px-5 py-3 text-white shadow-lg transition hover:bg-neutral-800">How our journal supports 7–12 →</button>
              </div>
            </div>
          </motion.div>
        </div>
        <div className="h-[60vh]" />
      </div>
    </section>
  );
}

function AgeCard({ ageLabel, emoji, caption }: { ageLabel: string; emoji: string; caption: string }) {
  return (
    <div className="flex h-full flex-col items-center justify-between gap-4">
      <div className="mt-2 text-6xl leading-none">{emoji}</div>
      <div className="text-center">
        <div className="text-xl font-semibold tracking-tight">{ageLabel}</div>
        <div className="text-sm text-neutral-500">{caption}</div>
      </div>
    </div>
  );
}

function InfoChip({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
      <div className="text-sm font-semibold">{title}</div>
      <div className="text-xs text-neutral-500">{subtitle}</div>
    </div>
  );
}
