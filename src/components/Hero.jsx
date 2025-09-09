import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";

export default function Hero() {
  const blobRef = useRef(null);

  useEffect(() => {
    if (blobRef.current) {
      gsap.to(blobRef.current, {
        y: 20,
        x: 15,
        duration: 6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    }
  }, []);

  return (
    <section className="relative overflow-hidden pt-28 pb-24 bg-gradient-to-b from-white via-gray-50 to-gray-100">
      {/* Floating background */}
      <div className="hero-bg-shape">
        <svg ref={blobRef} className="absolute right-0 top-8 opacity-25" width="520" height="520" viewBox="0 0 520 520" fill="none">
          <defs>
            <linearGradient id="g1" x1="0" x2="1">
              <stop offset="0" stopColor="#7c3aed" />
              <stop offset="1" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
          <circle cx="260" cy="260" r="220" fill="url(#g1)"></circle>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[60vh]">
          {/* Left */}
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.6 }}
              className="text-4xl md:text-6xl font-extrabold leading-tight text-primary"
            >
              Design · Transform · Accelerate
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="mt-6 text-lg md:text-xl text-gray-600 max-w-xl"
            >
              Redefining user experiences through Behavioural Science & AI — your trusted UI/UX design agency.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <a className="inline-flex items-center px-6 py-3 rounded-md bg-accent text-white font-medium hover:opacity-90 transition" href="#contact">Design A Quote</a>
              <a className="inline-flex items-center px-6 py-3 rounded-md border border-gray-300 hover:bg-gray-50 transition" href="#work">Our Work</a>
            </motion.div>
          </div>

          {/* Right */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-md bg-white/70 backdrop-blur rounded-2xl p-6 shadow-lg">
              <h3 className="font-semibold mb-3">Featured Projects</h3>
              <div className="space-y-3 text-sm">
                <div className="p-3 bg-white rounded-md shadow-sm">Leo9Studio Client</div>
                <div className="p-3 bg-white rounded-md shadow-sm">RIGI — Community Website</div>
                <div className="p-3 bg-white rounded-md shadow-sm">BMW — Platform Design</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
