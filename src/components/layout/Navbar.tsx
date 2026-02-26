"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 glass-panel border-b-0">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Brand Logo - Returns to Homepage */}
        <Link href="/" className="text-2xl font-serif font-bold text-indigo-dark tracking-tight">
          Shaadi<span className="text-marigold">Passport</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm font-medium text-indigo-light hover:text-marigold transition-colors">
            Attend a Wedding
          </Link>
          <Link href="/host/wizard" className="text-sm font-medium text-indigo-light hover:text-marigold transition-colors">
            Host a Guest
          </Link>
          <Link href="/itinerary" className="text-sm font-medium text-indigo-light hover:text-marigold transition-colors">
            My Itinerary
          </Link>
        </nav>

        {/* Actions - Routes to Split-Screen Auth */}
        <div className="flex items-center gap-4">
          <Link href="/auth">
            <Button variant="ghost" className="hidden md:inline-flex">
              Log In
            </Button>
          </Link>
          <Link href="/auth">
            <Button variant="primary">
              Get Started
            </Button>
          </Link>
        </div>
        
      </div>
    </header>
  );
}