"use client";

import { useState } from "react";

const experiences = [
  {
    title: "Portfolio Website",
    desc: "Created a simple personal portfolio using HTML, CSS, and React.",
  },
  {
    title: "Tribute Page Project",
    desc: "Built a tribute page to practice layout and styling.",
  },
  {
    title: "Web Development Practice",
    desc: "Practiced JavaScript and React fundamentals through mini projects.",
  },
];

export default function Experience() {
  const [active, setActive] = useState(0);

  return (
    <section className="my-12">
      <h2 className="text-2xl font-bold text-blue-700 mb-6">
        Experience
      </h2>

      <div className="flex gap-4">
        {/* Timeline buttons */}
        <div className="flex flex-col gap-2">
          {experiences.map((exp, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`px-3 py-2 text-left rounded transition ${
                active === i
                  ? "bg-blue-500 text-white"
                  : "bg-white hover:bg-blue-100"
              }`}
            >
              {exp.title}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 p-6 bg-white rounded-xl shadow">
          <h3 className="text-xl font-semibold text-blue-600">
            {experiences[active].title}
          </h3>
          <p className="mt-2 text-gray-700">
            {experiences[active].desc}
          </p>
        </div>
      </div>
    </section>
  );
}