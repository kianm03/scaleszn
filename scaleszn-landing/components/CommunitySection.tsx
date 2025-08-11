
"use client";
import { motion } from "framer-motion";

export default function CommunitySection() {
  return (
    <section className="bg-gray-50 py-20 px-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div>
          <div className="text-sm text-gray-600">Still Unsure?</div>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Try It, Risk-Free.</h2>
          <p className="mt-4 text-gray-700">If your child doesn’t love using Scaleszn in the first 30 days, email us and we’ll make it right—refund or swap. No forms, no stress.</p>
        </div>
        <motion.div initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}} className="bg-white rounded-3xl p-6 shadow">
          <h3 className="font-semibold">How it works</h3>
          <ol className="mt-3 space-y-2 text-gray-700 list-decimal list-inside">
            <li>Choose your journal</li>
            <li>Try it nightly for 10 minutes</li>
            <li>Keep it only if you see calmer evenings and growing confidence</li>
          </ol>
          <a href="#buy" className="mt-6 inline-block bg-black text-white px-6 py-3 rounded-full">Start Risk-Free</a>
        </motion.div>
      </div>
    </section>
  );
}
