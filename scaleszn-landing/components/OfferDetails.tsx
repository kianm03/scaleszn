
"use client";
import { motion } from "framer-motion";

export default function OfferDetails() {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div>
          <motion.h2 className="text-3xl md:text-4xl font-bold" initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
            Give Your Child The Inner Tools You Had To Learn As An Adult
          </motion.h2>
          <motion.p className="mt-6 text-gray-700 leading-relaxed" initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
            Most parents try to fix behavior on the surface. Kids need skills underneath—how to name feelings, talk to themselves kindly, set tiny goals, and bounce back after a wobble. Scaleszn makes this easy with simple, age-right pages your child completes in 5–10 minutes, without you turning into a “mindset coach.”
          </motion.p>
          <motion.p className="mt-4 text-gray-700 leading-relaxed" initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
            Inside, they’ll track moods, practice gratitude, learn the “thought detective” swap for negative loops, build identity with “I am” statements, and turn small wins into lasting habits—so confidence becomes who they are, not something you keep rescuing.
          </motion.p>
        </div>
        <div className="rounded-3xl bg-brandYellow/20 p-10">
          <div className="grid grid-cols-2 gap-4 text-sm">
            {["Mood tracking","Kindness missions","Thought Detective","Habit loop","Vision & goals","“I am” mirror"].map((t,i)=>(
              <div className="px-4 py-3 bg-white rounded-xl shadow-sm" key={i}>{t}</div>
            ))}
          </div>
          <button className="mt-6 bg-black text-white px-6 py-3 rounded-full">See Inside The Journal</button>
        </div>
      </div>
      <div className="max-w-5xl mx-auto mt-16 grid md:grid-cols-2 gap-8">
        <div className="bg-gray-50 p-6 rounded-2xl">
          <h3 className="font-semibold">Before</h3>
          <ul className="mt-3 space-y-2 text-gray-700 list-disc list-inside">
            <li>Bedtime meltdowns, homework battles</li>
            <li>Tips with no tools, sticker charts fade</li>
            <li>Mum guilt and doubt</li>
          </ul>
        </div>
        <div className="bg-gray-50 p-6 rounded-2xl">
          <h3 className="font-semibold">After</h3>
          <ul className="mt-3 space-y-2 text-gray-700 list-disc list-inside">
            <li>Calmer evenings</li>
            <li>Child names feelings and uses tools</li>
            <li>Micro-wins stack and closer connection</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
