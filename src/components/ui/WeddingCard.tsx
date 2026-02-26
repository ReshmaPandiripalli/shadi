"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Calendar, Sparkles, ShieldCheck } from "lucide-react";
import { type WeddingListing } from "@/lib/data/weddings";
import { cn } from "@/lib/utils";

interface WeddingCardProps {
  wedding: WeddingListing;
  className?: string;
}

export function WeddingCard({ wedding, className }: WeddingCardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 90) return "bg-mehendi-light/20 text-mehendi-light border-mehendi-light/30";
    if (score >= 80) return "bg-marigold/20 text-marigold-dark border-marigold/30";
    return "bg-indigo/10 text-indigo border-indigo/20";
  };

  const getGradient = (type: string) => {
    switch (type) {
      case "gradient-punjabi": return "from-marigold to-pink-600";
      case "gradient-telugu": return "from-mehendi to-emerald-800";
      case "gradient-royal": return "from-indigo-light to-purple-900";
      default: return "from-indigo/40 to-indigo-dark";
    }
  };

  return (
    // 1. Wrap the entire card in a Link pointing to our checkout route
    <Link href="/checkout" className="block w-full h-full outline-none focus-visible:ring-2 focus-visible:ring-marigold rounded-2xl">
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className={cn(
          "group relative flex flex-col h-full overflow-hidden rounded-2xl bg-white shadow-sm border border-indigo/5 cursor-pointer",
          className
        )}
      >
        <div className={cn("h-56 w-full bg-gradient-to-br relative p-4 flex flex-col justify-between", getGradient(wedding.imageUrl))}>
          <div className="flex justify-between items-start w-full">
            {wedding.isVerified && (
              <div className="flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-bold text-mehendi shadow-sm">
                <ShieldCheck size={14} />
                <span>Verified Host</span>
              </div>
            )}
            
            <div className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border shadow-sm backdrop-blur-md bg-white/95",
              getScoreColor(wedding.aiMatchScore)
            )}>
              <Sparkles size={14} className="animate-pulse" />
              <span>{wedding.aiMatchScore}% Match</span>
            </div>
          </div>
        </div>

        <div className="p-5 flex flex-col flex-grow">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-serif font-bold text-indigo-dark leading-tight group-hover:text-marigold transition-colors">
              {wedding.title}
            </h3>
          </div>
          
          <p className="text-sm font-medium text-indigo/60 mb-4">
            Hosted by {wedding.hostNames}
          </p>

          <div className="space-y-2 mb-6">
            <div className="flex items-center text-sm text-indigo/80">
              <MapPin size={16} className="mr-2 text-indigo/40" />
              {wedding.region}
            </div>
            <div className="flex items-center text-sm text-indigo/80">
              <Calendar size={16} className="mr-2 text-indigo/40" />
              {wedding.dates}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {wedding.tags.map((tag) => (
              <span key={tag} className="px-2.5 py-1 bg-ivory-200 text-indigo-light text-xs font-medium rounded-md border border-indigo/5">
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-auto pt-4 border-t border-indigo/5 flex justify-between items-center">
            <div>
              <span className="text-xs text-indigo/60 block">Experience from</span>
              <span className="text-lg font-bold text-indigo-dark">${wedding.priceStartsAt}</span>
            </div>
            <div className="text-sm font-medium text-marigold group-hover:underline">
              Book Experience &rarr;
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}