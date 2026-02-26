"use client";

import React from "react";
import { motion, Variants } from "framer-motion"; // 1. Import Variants type
import { WeddingCard } from "@/components/ui/WeddingCard";
import { dummyWeddings } from "@/lib/data/weddings";

// 2. Explicitly type as Variants to prevent TypeScript from widening "spring" to string
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15, 
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      type: "spring", // Now TypeScript knows this must be the exact literal "spring"
      stiffness: 300, 
      damping: 24 
    } 
  },
};

export function WeddingFeed() {
  return (
    <section className="py-16 px-6 max-w-7xl mx-auto">
      {/* Feed Header */}
      <div className="mb-12 text-center md:text-left flex flex-col md:flex-row justify-between items-end gap-6">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-serif font-bold text-indigo-dark mb-4 tracking-tight">
            Curated Cultural Experiences
          </h2>
          <p className="text-lg text-indigo/70">
            Based on your profile, our AI has prioritized weddings where your comfort, dietary preferences, and energy levels perfectly match the host family's vibe.
          </p>
        </div>
        
        {/* Mock Filter Buttons */}
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          <button className="px-4 py-2 rounded-full bg-indigo text-white text-sm font-medium shadow-sm whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo">
            All Matches
          </button>
          <button className="px-4 py-2 rounded-full bg-white border border-indigo/10 text-indigo-light hover:bg-ivory text-sm font-medium transition-colors whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo">
            High Energy
          </button>
          <button className="px-4 py-2 rounded-full bg-white border border-indigo/10 text-indigo-light hover:bg-ivory text-sm font-medium transition-colors whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo">
            Traditional
          </button>
        </div>
      </div>

      {/* Responsive Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {dummyWeddings.map((wedding) => (
          <motion.div key={wedding.id} variants={itemVariants}>
            <WeddingCard wedding={wedding} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}