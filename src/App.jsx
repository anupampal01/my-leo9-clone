import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Clients from "./components/Clients";

export default function App() {
  return (
    <div className="font-sans text-gray-900">
      <Navbar />
      <main className="relative">
        <Hero />
        <div className="max-w-7xl mx-auto px-6">
          <Services />
          <Clients />
        </div>
      </main>
      <footer className="bg-primary text-gray-300 text-center py-8 text-sm">
        © {new Date().getFullYear()} Leo9Studio Clone — built by <span className="text-accent font-medium">Anupam Pal</span>
      </footer>
    </div>
  );
}
