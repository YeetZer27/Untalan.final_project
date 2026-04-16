"use client";

import { useEffect, useRef, useState } from "react";

const skills = [
  { name: "Python", level: 60 },
  { name: "JavaScript", level: 55 },
  { name: "Java", level: 63 },
  { name: "C++", level: 70 },
  { name: "HTML/CSS", level: 75 },
  { name: "Node.js", level: 50 },
  { name: "Git", level: 65 },
  { name: "SQL", level: 60 },
];

export default function Skills() {
  const sectionRef = useRef(null); // ✅ FIXED (NO TYPES)

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="my-12">
      <h2 className="text-2xl font-bold text-blue-700 border-b-2 border-blue-300 pb-2">
        Skills
      </h2>

      <div className="mt-6 space-y-4">
        {skills.map((skill, index) => (
          <div key={index}>
            <div className="flex justify-between text-sm mb-1">
              <span>{skill.name}</span>
              <span>{skill.level}%</span>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className="h-3 bg-blue-500 rounded-full transition-all duration-1000 ease-out"
                style={{
                  width: visible ? `${skill.level}%` : "0%",
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}