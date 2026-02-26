"use client";

import React, { useState } from "react";
import { useForm, Controller, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { ChevronRight, ChevronLeft, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation"; // 1. Router imported

import { hostListingSchema, type HostListingValues } from "@/lib/validations/hostListing";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const stepVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 50 : -50,
    opacity: 0,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 300, damping: 30 },
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 50 : -50,
    opacity: 0,
    transition: { duration: 0.2 },
  }),
};

const AVAILABLE_EVENTS = ["Sangeet", "Haldi", "Mehendi", "Muhurtham", "Reception"];

export function HostWizard() {
  const [step, setStep] = useState<number>(1);
  const [direction, setDirection] = useState<number>(0);
  const router = useRouter(); // 2. Router initialized

  const {
    register,
    handleSubmit,
    control,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<HostListingValues>({
    resolver: zodResolver(hostListingSchema),
    defaultValues: {
      events: [],
      rules: { noPhotos: false, noAlcohol: false, womenOnlyRituals: false },
    },
    mode: "onChange",
  });

  const nextStep = async () => {
    let fieldsToValidate: (keyof HostListingValues)[] = [];
    if (step === 1) fieldsToValidate = ["coupleNames", "city", "guestLimit"];
    if (step === 2) fieldsToValidate = ["events"];

    const isStepValid = await trigger(fieldsToValidate);
    if (isStepValid) {
      setDirection(1);
      setStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    setDirection(-1);
    setStep((prev) => prev - 1);
  };

  // 3. Strictly typed submission handler with redirect
  const processSubmit: SubmitHandler<HostListingValues> = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Verified Listing Ready for Escrow:", data);
    
    // Redirect host back to the homepage (or dashboard) after successfully listing
    router.push("/");
  };

  // 4. Safe wrapper to prevent Turbopack/Hook Form event handler conflicts
  const handleFormSubmit = (e: React.FormEvent) => {
    if (step !== 3) {
      e.preventDefault();
      return;
    }
    void handleSubmit(processSubmit)(e);
  };

  return (
    <form 
      onSubmit={handleFormSubmit}
      className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm border border-indigo/10 overflow-hidden"
    >
      <div className="bg-indigo p-6 text-white flex justify-between items-center">
        <div>
          <h2 className="text-xl font-serif font-bold tracking-tight">List Your Wedding</h2>
          <p className="text-sm text-white/70 font-sans mt-1">Step {step} of 3</p>
        </div>
        <ShieldCheck className="text-marigold opacity-80" size={32} />
      </div>

      <div className="p-8 relative min-h-[400px] overflow-hidden">
        <AnimatePresence mode="popLayout" custom={direction}>
          
          {step === 1 && (
            <motion.div
              key="step1"
              custom={direction}
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="space-y-6"
            >
              <h3 className="text-2xl font-serif font-bold text-indigo-dark tracking-tight">The Basics</h3>
              <p className="text-sm text-indigo/70 mb-6">Let's start with who is getting married and where.</p>
              
              <Input
                label="Couple's Names"
                placeholder="e.g. Priya & Rahul"
                {...register("coupleNames")}
                error={errors.coupleNames?.message}
              />
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="City / Venue Region"
                  placeholder="e.g. Vizianagaram, AP"
                  {...register("city")}
                  error={errors.city?.message}
                />
                <Input
                  label="Max Foreign Guests"
                  type="number"
                  placeholder="1-50"
                  {...register("guestLimit", { valueAsNumber: true })}
                  error={errors.guestLimit?.message}
                />
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              custom={direction}
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="space-y-8"
            >
              <div>
                <h3 className="text-2xl font-serif font-bold text-indigo-dark tracking-tight">Events & Privacy</h3>
                <p className="text-sm text-indigo/70">Select the events guests can attend and set your rules.</p>
              </div>

              <div>
                <label className="text-sm font-medium text-indigo-light mb-3 block">Available Events</label>
                <div className="flex flex-wrap gap-2">
                  <Controller
                    name="events"
                    control={control}
                    render={({ field }) => (
                      <>
                        {AVAILABLE_EVENTS.map((event) => (
                          <button
                            key={event}
                            type="button"
                            onClick={() => {
                              const current = field.value || [];
                              const updated = current.includes(event)
                                ? current.filter((e) => e !== event)
                                : [...current, event];
                              field.onChange(updated);
                            }}
                            className={cn(
                              "px-4 py-2 rounded-full border text-sm font-medium transition-colors",
                              field.value?.includes(event)
                                ? "bg-marigold text-white border-marigold"
                                : "bg-ivory border-indigo/20 text-indigo/70 hover:border-indigo/40"
                            )}
                          >
                            {event}
                          </button>
                        ))}
                      </>
                    )}
                  />
                </div>
                {errors.events && <p className="text-red-500 text-xs mt-2">{errors.events.message}</p>}
              </div>

              <div className="space-y-3 p-4 bg-indigo/5 rounded-xl border border-indigo/10">
                <h4 className="text-sm font-bold text-indigo-dark mb-2">Strict House Rules</h4>
                <div className="flex items-center gap-3">
                  <input type="checkbox" id="noPhotos" className="accent-marigold w-4 h-4" {...register("rules.noPhotos")} />
                  <label htmlFor="noPhotos" className="text-sm text-indigo/80 cursor-pointer">Strictly No Photos/Reels</label>
                </div>
                <div className="flex items-center gap-3">
                  <input type="checkbox" id="noAlcohol" className="accent-marigold w-4 h-4" {...register("rules.noAlcohol")} />
                  <label htmlFor="noAlcohol" className="text-sm text-indigo/80 cursor-pointer">Dry Event (No Alcohol)</label>
                </div>
                <div className="flex items-center gap-3">
                  <input type="checkbox" id="womenOnly" className="accent-marigold w-4 h-4" {...register("rules.womenOnlyRituals")} />
                  <label htmlFor="womenOnly" className="text-sm text-indigo/80 cursor-pointer">Includes Women-Only Rituals</label>
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              custom={direction}
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="space-y-6"
            >
              <h3 className="text-2xl font-serif font-bold text-indigo-dark tracking-tight">Contribution & Escrow</h3>
              <p className="text-sm text-indigo/70 mb-6">Set the guest contribution per person. Funds are held in escrow and released 24 hours after the event.</p>
              
              <div className="relative">
                <span className="absolute left-4 top-[38px] text-indigo/50 font-medium">$</span>
                <Input
                  label="Contribution Amount (USD)"
                  type="number"
                  placeholder="150"
                  className="pl-8"
                  {...register("contributionAmount", { valueAsNumber: true })}
                  error={errors.contributionAmount?.message}
                />
              </div>

              <div className="bg-mehendi/10 border border-mehendi/20 p-4 rounded-xl flex items-start gap-3 mt-4">
                <ShieldCheck className="text-mehendi mt-0.5 shrink-0" size={18} />
                <p className="text-xs text-mehendi-dark leading-relaxed">
                  Your safety and financial security are guaranteed. ShaadiPassport handles all guest vetting, KYC, and payment processing automatically.
                </p>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      <div className="p-6 bg-ivory/50 border-t border-indigo/5 flex justify-between items-center">
        {step > 1 ? (
          <Button type="button" variant="ghost" onClick={prevStep} className="gap-2">
            <ChevronLeft size={16} /> Back
          </Button>
        ) : (
          <div /> 
        )}

        {step < 3 ? (
          <Button type="button" onClick={nextStep} className="gap-2">
            Next <ChevronRight size={16} />
          </Button>
        ) : (
          <Button 
            type="submit" 
            isLoading={isSubmitting} 
            className="bg-mehendi hover:bg-mehendi-light gap-2"
          >
            Publish to Waitlist <ShieldCheck size={16} />
          </Button>
        )}
      </div>
    </form>
  );
}