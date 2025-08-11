
"use client";
import { motion } from "framer-motion";

export default function BuyBox() {
  return (
    <section id="buy" className="bg-gray-50 py-20 px-6 text-center">
      <motion.h3 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-3xl font-bold">
        Limited-Time Offer — Save £20 Today
      </motion.h3>
      <p className="mt-4 text-lg max-w-xl mx-auto text-gray-600">
        Scaleszn is your child’s 5-in-1 daily system for emotional skills, confidence, habits, gratitude, and goals—done in minutes.
      </p>

      <div className="mt-10 grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {[
          { title: "1 Journal", save: "Save £10", price: "£29", badge: "" },
          { title: "2 Journals (Siblings)", save: "Save £30", price: "£49", badge: "Best Seller" },
          { title: "3 Journals (Gift Pack)", save: "Save £60", price: "£69", badge: "Best Value" },
        ].map((b, i)=> (
          <div key={i} className={`bg-white rounded-3xl shadow-lg p-6 text-left border ${b.badge ? "border-black" : "border-transparent"}`}>
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-bold text-lg">{b.title}</h4>
                <p className="text-sm text-gray-500">{b.save}</p>
              </div>
              <div className="text-xl font-bold">{b.price}</div>
            </div>
            {b.badge && <div className="mt-3 inline-block text-xs uppercase tracking-wide bg-black text-white px-3 py-1 rounded-full">{b.badge}</div>}
            <ul className="mt-4 text-sm text-gray-700 space-y-1 list-disc list-inside">
              <li>Calmer emotions fast</li>
              <li>Real confidence habits</li>
              <li>Screen-free evening routine</li>
              <li>UK-made quality</li>
            </ul>
            <button className="mt-6 bg-black text-white py-3 px-6 rounded-full w-full">Buy Now — 100% Secure</button>
            <p className="mt-2 text-xs text-gray-500">With you in 4–8 days • Hassle-free returns</p>
          </div>
        ))}
      </div>
      <div className="mt-6 text-xs text-gray-500">Visa • Mastercard • PayPal • Amex • Apple Pay</div>
    </section>
  );
}
