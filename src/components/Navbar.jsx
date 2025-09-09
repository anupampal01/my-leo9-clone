import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45 }}
      className={`fixed w-full z-40 top-0 transition-colors duration-300 ${
        scrolled ? "bg-white/90 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src="/logo.svg" alt="logo" className="h-8 w-auto" />
          <span className="font-bold text-lg text-primary">Leo9Studio</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a className="hover:text-accent transition-colors" href="#work">Work</a>
          <a className="hover:text-accent transition-colors" href="#services">Services</a>
          <a className="hover:text-accent transition-colors" href="#clients">Clients</a>
          <a className="hover:text-accent transition-colors" href="#about">About</a>
          <a className="hover:text-accent transition-colors" href="#knowledge">Knowledge</a>
        </nav>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-4">
          <button className="hidden md:inline-block px-5 py-2 rounded-md text-sm font-medium text-white bg-accent hover:opacity-90 transition">
            Design A Quote
          </button>

          <button
            className="md:hidden p-2 rounded-md"
            onClick={() => setOpen(!open)}
            aria-label="menu"
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" className="stroke-2">
              <path d={open ? "M6 18L18 6M6 6l12 12" : "M3 6h18M3 12h18M3 18h18"} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={{ height: 0 }}
        animate={{ height: open ? "auto" : 0 }}
        transition={{ duration: 0.28 }}
        className="md:hidden overflow-hidden bg-white/95 backdrop-blur-md shadow-sm"
      >
        <div className="px-6 py-4 flex flex-col gap-3 text-sm font-medium">
          <a href="#work" className="py-2 hover:text-accent">Work</a>
          <a href="#services" className="py-2 hover:text-accent">Services</a>
          <a href="#clients" className="py-2 hover:text-accent">Clients</a>
          <a href="#about" className="py-2 hover:text-accent">About</a>
          <a href="#knowledge" className="py-2 hover:text-accent">Knowledge</a>
        </div>
      </motion.div>
    </motion.header>
  );
}
