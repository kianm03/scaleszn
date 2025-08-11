
"use client";
import { motion } from "framer-motion";

export default function HowTo() {
  const steps = [
    { t: "Check In", d: "Circle today’s mood and energy." },
    { t: "Do The Page", d: "Gratitude, Thought Detective, or a tiny goal." },
    { t: "“I Am” Mirror", d: "Read today’s identity line out loud." },
    { t: "Win Stack", d: "One micro-win for tomorrow." },
  ];
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold">How Your Child Uses It In 4 Easy Steps</h2>
        <p className="mt-3 text-gray-600">Clear, screen-free steps your child can do daily—so you feel confident it’s working.</p>
        <div className="mt-10 grid md:grid-cols-4 gap-6">
          {steps.map((s, i)=>(
            <motion.div key={i} initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}} className="p-6 rounded-2xl bg-gray-50">
              <div className="text-sm font-semibold text-gray-500">Step {i+1}</div>
              <div className="mt-2 font-semibold">{s.t}</div>
              <p className="text-gray-700 mt-2">{s.d}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-8 flex items-center justify-center gap-3">
          <span className="inline-block text-xs px-3 py-1 rounded-full bg-gray-100">30-Day Money-Back</span>
          <a href="#buy" className="inline-block bg-black text-white px-6 py-3 rounded-full">See Today’s Page</a>
        </div>
      </div>
    </section>
  );
}
