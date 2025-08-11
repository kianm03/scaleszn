
"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative bg-white min-h-screen flex flex-col justify-center items-center text-center px-6">
      <motion.h1 
        initial={{ opacity: 0, y: 40 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-6xl font-bold leading-tight max-w-3xl"
      >
        Raise Confident Kids Who Don’t Carry Your Old Worries
      </motion.h1>

      <motion.p 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ delay: 0.2, duration: 0.8 }}
        className="mt-6 text-lg max-w-2xl text-gray-600"
      >
        A 5-minute-a-day kids’ journal that trains healthy self-talk, emotional skills, and real-world confidence—so your child grows up secure, resilient, and ready for life. No expertise needed.
      </motion.p>

      <motion.button 
        whileHover={{ scale: 1.05 }}
        className="mt-8 bg-black text-white py-4 px-8 rounded-full font-semibold text-lg"
      >
        Break The Cycle Today
      </motion.button>

      <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 text-sm">
        {["Real confidence", "Calmer emotions", "Better habits", "Stronger bond"].map((b, i) => (
          <div key={i} className="font-medium">{b}</div>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-3 gap-3 text-xs text-gray-700 max-w-3xl">
        {[
          "5-minute routine","Self-guided pages","Goal setting early","Growth mindset","Worry tools","Mood check-ins",
          "Gratitude practice","Positive self-talk","Screen-free time","School readiness","Handles setbacks","Independent thinking"
        ].map((b, i) => <div key={i} className="px-3 py-2 rounded-full bg-gray-100">{b}</div>)}
      </div>
    </section>
  );
}
