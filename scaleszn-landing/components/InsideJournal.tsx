
"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function InsideJournal() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const o1 = useTransform(scrollYProgress, [0.05, 0.2], [0, 1]);
  const o2 = useTransform(scrollYProgress, [0.15, 0.3], [0, 1]);
  const o3 = useTransform(scrollYProgress, [0.25, 0.4], [0, 1]);
  const o4 = useTransform(scrollYProgress, [0.35, 0.5], [0, 1]);
  const o5 = useTransform(scrollYProgress, [0.45, 0.6], [0, 1]);

  return (
    <section ref={ref} className="relative bg-white h-[220vh]">
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center">Inside The Scaleszn Kids Journal</h2>
        <p className="mt-2 text-gray-600 text-center max-w-2xl">Research-backed pages that build skills Emma actually wants for her child.</p>
        <div className="relative mt-8 w-full max-w-4xl h-[520px] rounded-3xl bg-gradient-to-br from-white to-gray-50 shadow-inner">
          <div className="absolute inset-6 rounded-2xl border-2 border-dashed border-gray-200 flex items-center justify-center">
            <span className="text-gray-400 text-sm">Your journal flat-lay image</span>
          </div>
          <Arrow label="Mood Check-In → Emotionally steady kids" style={{left:"-20px", top:"40px"}} opacity={o1} />
          <Arrow label="Thought Detective → Confident self-talk" style={{right:"-20px", top:"120px"}} opacity={o2} />
          <Arrow label="“I Am” Mirror → Real self-belief" style={{left:"-20px", bottom:"160px"}} opacity={o3} />
          <Arrow label="Tiny Goal + Habit Loop → Motivated & capable" style={{right:"-20px", bottom:"120px"}} opacity={o4} />
          <Arrow label="Gratitude & Kindness → Happier home" style={{left:"-20px", bottom:"20px"}} opacity={o5} />
        </div>
        <a href="#buy" className="mt-8 inline-block bg-black text-white px-6 py-3 rounded-full">Flip Through A Sample</a>
      </div>
    </section>
  );
}

function Arrow({ label, style, opacity }:{ label:string; style:any; opacity:any }){
  return (
    <motion.div style={{ opacity }} className="absolute flex items-center gap-2">
      <div className="hidden md:block w-20 h-0.5 bg-gray-300" />
      <div className="px-3 py-2 bg-black text-white text-xs rounded-full shadow">{label}</div>
    </motion.div>
  );
}
