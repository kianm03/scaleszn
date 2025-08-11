
"use client";
import { motion } from "framer-motion";

export default function Listicle() {
  const items = [
    { title: "Teaches Tools, Not Quotes", desc: "Kids learn mood check-ins, thought swaps, and coping steps they can use at school, with friends, and at home—so resilience becomes automatic." },
    { title: "Micro-Wins → Identity", desc: "5 minutes of tiny goals, “I am” language, and gratitude stack into a self-image of “I can do hard things.”" },
    { title: "Big Feelings, Simple Tools", desc: "Name it, tame it, and move on—without hours of drama." },
    { title: "No Expertise Needed", desc: "Clear prompts lead the way. You facilitate, the pages teach. Perfect for busy evenings." },
    { title: "New Story, New Future", desc: "From “I’m not good at…” to “Here’s my plan.” Prevent the patterns you fear repeating." }
  ];
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center">5 Reasons This Journal Fast-Tracks Real Confidence</h2>
        <div className="mt-4 flex justify-center gap-3 text-xs">
          {["Toxic-free", "UK-made", "Screen-free", "Money-back"].map((t,i)=>(
            <span key={i} className="px-3 py-1 bg-gray-100 rounded-full">{t}</span>
          ))}
        </div>
        <div className="mt-10 grid md:grid-cols-2 gap-6">
          {items.map((it, i)=> (
            <motion.div key={i} initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}} className="p-6 rounded-2xl bg-gray-50">
              <h3 className="font-semibold">{it.title}</h3>
              <p className="mt-2 text-gray-700">{it.desc}</p>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <a href="#buy" className="inline-block bg-black text-white px-6 py-3 rounded-full">Start Their Confidence Journey</a>
        </div>
      </div>
    </section>
  );
}
