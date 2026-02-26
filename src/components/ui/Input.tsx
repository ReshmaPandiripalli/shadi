"use client";

import React, { forwardRef } from "react";
import { cn } from "@/lib/utils";

// Extends standard HTML input attributes strictly
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", label, error, id, ...props }, ref) => {
    // Generate a unique ID if one isn't provided for accessibility linkage
    const inputId = id || `input-${label.replace(/\s+/g, "-").toLowerCase()}`;

    return (
      <div className="flex flex-col space-y-1.5 w-full">
        <label 
          htmlFor={inputId} 
          className="text-sm font-medium text-indigo-light tracking-tight"
        >
          {label}
        </label>
        <input
          id={inputId}
          type={type}
          className={cn(
            "flex h-11 w-full rounded-md border border-indigo/20 bg-white/50 px-3 py-2 text-sm text-indigo ring-offset-ivory transition-colors",
            "file:border-0 file:bg-transparent file:text-sm file:font-medium",
            "placeholder:text-indigo/40",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold/50 focus-visible:border-marigold",
            "disabled:cursor-not-allowed disabled:opacity-50",
            error && "border-red-500 focus-visible:ring-red-500/50 focus-visible:border-red-500",
            className
          )}
          ref={ref}
          {...props}
        />
        {/* Render Zod errors with a smooth layout shift prevention */}
        {error && (
          <span className="text-xs font-medium text-red-500 animate-fade-in">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";