"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import AboutMe from "./components/AboutMe";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main className="bg-gray-50 text-gray-900 min-h-screen p-6">

      {/* HEADER */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center py-8 bg-blue-500 text-white rounded-xl"
      >
        <h1 className="text-4xl font-bold">My Portfolio</h1>
        <p className="mt-2">Aspiring Web Developer</p>
      </motion.header>

      {/* PROFILE IMAGE */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
        className="flex justify-center my-8"
      >
        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-blue-500">
          <Image
            src="/me.jpg"
            alt="Profile"
            width={128}
            height={128}
            className="object-cover"
          />
        </div>
      </motion.div>

      {/* CONTENT */}
      <div className="max-w-4xl mx-auto space-y-10">

        <AnimatedSection>
          <AboutMe />
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <Education />
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <Experience />
        </AnimatedSection>

        <AnimatedSection delay={0.3}>
          <Skills />
        </AnimatedSection>

        <AnimatedSection delay={0.4}>
          <Contact />
        </AnimatedSection>

      </div>
    </main>
  );
}

/* Reusable scroll animation wrapper */
function AnimatedSection({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}