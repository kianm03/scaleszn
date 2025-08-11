
"use client";
import { useState } from "react";

const faqs = [
  { q: "What ages is it for?", a: "Best for 6–12. Pages are simple, visual, and age-right." },
  { q: "How long does it take each day?", a: "About 5–10 minutes. Enough to build a habit without battles." },
  { q: "Do I need to guide my child?", a: "No expertise needed. Prompts lead the way. Read along at first; most kids take over quickly." },
  { q: "What outcomes should I expect?", a: "Calmer emotions, kinder self-talk, more motivation, and steady confidence within weeks." },
  { q: "Shipping & returns?", a: "Ships in 4–8 days. 30-day money-back guarantee—no hoops." },
];

export default function FAQ() {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center">FAQs</h2>
        <div className="mt-8 divide-y divide-gray-200 rounded-2xl border border-gray-200">
          {faqs.map((f,i)=>(<Item key={i} q={f.q} a={f.a} />))}
        </div>
      </div>
    </section>
  );
}

function Item({ q, a }:{ q:string; a:string }){
  const [open, setOpen] = useState(false);
  return (
    <div className="p-5">
      <button onClick={()=>setOpen(!open)} className="w-full flex justify-between items-center text-left">
        <span className="font-semibold">{q}</span>
        <span className="text-xl">{open ? "–" : "+"}</span>
      </button>
      {open && <p className="mt-3 text-gray-700">{a}</p>}
    </div>
  );
}
