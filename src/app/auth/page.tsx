"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Mail, Smartphone } from "lucide-react";

import { hostAuthSchema, type HostAuthValues } from "@/lib/validations/auth";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type AuthMode = "guest" | "host";

export default function AuthPage() {
  const [mode, setMode] = useState<AuthMode>("guest");

  // Strict form initialization for the Host OTP flow
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<HostAuthValues>({
    resolver: zodResolver(hostAuthSchema),
  });

  const onSubmitHost = async (data: HostAuthValues) => {
    // Simulate API call to trigger SMS OTP
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("OTP Sent to:", data.phoneNumber);
  };

  return (
    <div className="min-h-screen flex bg-ivory selection:bg-marigold selection:text-white">
      
      {/* LEFT PANEL: Editorial Imagery & Brand Trust */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-indigo">
        {/* We use a beautiful CSS gradient here to prevent Next.js image domain errors while maintaining a premium look */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-dark via-indigo to-marigold/20 opacity-90" />
        
        <div className="relative z-10 flex flex-col justify-between p-16 h-full text-white w-full">
          <Link href="/" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors w-fit">
            <ArrowLeft size={20} />
            <span className="font-medium">Back to home</span>
          </Link>

          <div>
            <h1 className="text-5xl font-serif font-bold mb-6 leading-tight">
              {mode === "guest" 
                ? "Experience the magic of an authentic Indian wedding." 
                : "Share your joy safely, with verified global guests."}
            </h1>
            <p className="text-lg text-white/80 max-w-md font-sans">
              {mode === "guest"
                ? "Join our verified concierge platform to respectfully attend India's most powerful cultural celebrations."
                : "Maintain full control over your privacy, venue, and rituals while welcoming the world to your family's celebration."}
            </p>
          </div>

          <div className="text-sm font-medium text-white/50">
            © {new Date().getFullYear()} ShaadiPassport. Secure Escrow Platform.
          </div>
        </div>
      </div>

      {/* RIGHT PANEL: The Authentication Interface */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 sm:p-12 lg:p-24 relative">
        
        {/* Mobile Back Button */}
        <Link href="/" className="lg:hidden absolute top-8 left-8 flex items-center gap-2 text-indigo-light">
          <ArrowLeft size={20} />
        </Link>

        <div className="w-full max-w-md space-y-8">
          
          {/* Header */}
          <div className="text-center">
            <h2 className="text-3xl font-serif font-bold text-indigo-dark tracking-tight">
              Welcome
            </h2>
            <p className="text-indigo/60 mt-2 font-medium">
              Choose how you want to use ShaadiPassport
            </p>
          </div>

          {/* Elegant Segmented Control (Guest vs Host) */}
          <div className="flex p-1 bg-indigo/5 rounded-xl">
            <button
              onClick={() => setMode("guest")}
              className={cn(
                "w-1/2 py-2.5 text-sm font-bold rounded-lg transition-all duration-300",
                mode === "guest" ? "bg-white text-indigo-dark shadow-sm" : "text-indigo/50 hover:text-indigo"
              )}
            >
              I am a Guest
            </button>
            <button
              onClick={() => setMode("host")}
              className={cn(
                "w-1/2 py-2.5 text-sm font-bold rounded-lg transition-all duration-300",
                mode === "host" ? "bg-white text-indigo-dark shadow-sm" : "text-indigo/50 hover:text-indigo"
              )}
            >
              I am a Host
            </button>
          </div>

          {/* Animated Form Area */}
          <div className="relative min-h-[250px]">
            <AnimatePresence mode="wait">
              
              {/* GUEST FLOW: Frictionless Social Auth */}
              {mode === "guest" && (
                <motion.div
                  key="guest-form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4 absolute inset-0"
                >
                  <Button variant="outline" className="w-full h-12 relative flex justify-center items-center gap-3 border-indigo/20 hover:bg-indigo/5 text-indigo-dark">
                    <Mail size={18} />
                    Continue with Google
                  </Button>
                  <Button variant="outline" className="w-full h-12 relative flex justify-center items-center gap-3 border-indigo/20 hover:bg-indigo/5 text-indigo-dark">
                    {/* Standard Apple Icon SVG Path for strict UI standards */}
                    <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z"/><path d="M10 2c1 .5 2 2 2 5h-2c0-3-1-4-2-5Z"/></svg>
                    Continue with Apple
                  </Button>

                  <div className="pt-6 text-center">
                    <p className="text-xs text-indigo/50 leading-relaxed">
                      By continuing, you agree to our strictly enforced <br/>
                      <span className="underline cursor-pointer hover:text-indigo">Cultural Code of Conduct</span> and <span className="underline cursor-pointer hover:text-indigo">Privacy Policy</span>.
                    </p>
                  </div>
                </motion.div>
              )}

              {/* HOST FLOW: High-Trust Phone OTP */}
              {mode === "host" && (
                <motion.div
                  key="host-form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6 absolute inset-0"
                >
                  <form onSubmit={handleSubmit(onSubmitHost)} className="space-y-4">
                    <div className="space-y-1">
                      <Input
                        label="Phone Number"
                        type="tel"
                        placeholder="+91 98765 43210"
                        {...register("phoneNumber")}
                        error={errors.phoneNumber?.message}
                      />
                      <p className="text-xs text-indigo/50 flex items-center gap-1.5 pt-1">
                        <Smartphone size={12} />
                        We will send a secure OTP via SMS/WhatsApp.
                      </p>
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full h-12" 
                      isLoading={isSubmitting}
                    >
                      Send Verification Code
                    </Button>
                  </form>

                  <div className="text-center pt-2">
                    <p className="text-xs text-indigo/50">
                      We require a verified phone number to ensure the highest level of safety for your family and venue.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
}