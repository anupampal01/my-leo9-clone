import React from "react";
import { motion } from "framer-motion";

const list = [
  { title: "UI Design", desc: "Pixel-perfect UI with design systems." },
  { title: "UX Research", desc: "User research & testing for product-market fit." },
  { title: "Web Development", desc: "Frontend & backend engineering (React/Node)." },
  { title: "Neuromarketing", desc: "Psychology-driven conversion design." },
];

export default function Services() {
  return (
    <section id="services" className="py-20">
      <h2 className="text-3xl font-bold mb-10 text-center">Our Services</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {list.map((s) => (
          <motion.div
            key={s.title}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25 }}
            className="p-6 bg-white rounded-xl shadow hover:shadow-md transition"
          >
            <h3 className="font-semibold text-lg">{s.title}</h3>
            <p className="mt-3 text-gray-600 text-sm">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
