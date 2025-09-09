import React from "react";

const clients = new Array(12).fill("Leo9Studio Client");

export default function Clients() {
  return (
    <section id="clients" className="py-20 bg-gray-50">
      <h2 className="text-3xl font-bold mb-10 text-center">Our Clients</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {clients.map((c, i) => (
          <div key={i} className="p-4 bg-white rounded-lg flex items-center justify-center shadow-sm text-sm font-medium hover:shadow-md transition">
            {c}
          </div>
        ))}
      </div>
    </section>
  );
}
