"use client";

import React, { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { ShieldCheck, Lock, CreditCard, CheckCircle } from "lucide-react";
import { useRouter } from "next/navigation"; // 1. Router imported

import { checkoutSchema, type CheckoutValues } from "@/lib/validations/checkout";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export function CheckoutFlow() {
  const [isSuccess, setIsSuccess] = useState(false);
  const router = useRouter(); // 2. Router initialized

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    mode: "onBlur",
  });

  // Perfectly typed SubmitHandler returning void to satisfy the HTML form
  const processPayment: SubmitHandler<CheckoutValues> = async (data) => {
    // Simulate secure network request to Stripe/Payment Gateway
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log("Payment tokenized and securely held in Escrow for:", data.nameOnCard);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }} 
        animate={{ opacity: 1, scale: 1 }} 
        className="max-w-md mx-auto bg-white p-10 rounded-2xl shadow-sm border border-mehendi/20 text-center"
      >
        <CheckCircle className="w-16 h-16 text-mehendi mx-auto mb-6" />
        <h2 className="text-3xl font-serif font-bold text-indigo-dark mb-4">Booking Confirmed</h2>
        <p className="text-indigo/70 mb-8">
          Your funds are securely held in escrow. They will not be released to the host until 24 hours after you successfully check in to the event.
        </p>
        {/* 3. Programmatic client-side redirect applied */}
        <Button variant="primary" className="w-full" onClick={() => router.push("/itinerary")}>
          View Your Itinerary
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
      
      {/* LEFT COLUMN: Secure Payment Form */}
      <div className="lg:col-span-7 space-y-8">
        <div>
          <h2 className="text-3xl font-serif font-bold text-indigo-dark tracking-tight mb-2">
            Secure Checkout
          </h2>
          <p className="text-indigo/70">
            Complete your booking for the <span className="font-semibold">Big Fat Punjabi Sangeet</span>.
          </p>
        </div>

        {/* Escrow Trust Badge */}
        <div className="bg-mehendi/10 border border-mehendi/20 p-5 rounded-xl flex items-start gap-4">
          <ShieldCheck className="text-mehendi shrink-0 mt-1" size={24} />
          <div>
            <h4 className="font-bold text-mehendi-dark mb-1">ShaadiPassport Escrow Guarantee</h4>
            <p className="text-sm text-mehendi-dark/80 leading-relaxed">
              You are paying through our secure platform. We hold your payment safely and only release it to the host family after your verified attendance. If the event is canceled, you are fully refunded.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit(processPayment)} className="space-y-6 bg-white p-8 rounded-2xl shadow-sm border border-indigo/10">
          <div className="flex items-center gap-2 mb-6 border-b border-indigo/5 pb-4">
            <CreditCard className="text-indigo/40" size={20} />
            <h3 className="font-serif font-bold text-lg text-indigo-dark">Payment Details</h3>
            <Lock className="text-mehendi ml-auto" size={16} />
          </div>

          <Input
            label="Name on Card"
            placeholder="John Doe"
            {...register("nameOnCard")}
            error={errors.nameOnCard?.message}
          />
          
          <Input
            label="Card Number"
            placeholder="0000 0000 0000 0000"
            maxLength={16}
            {...register("cardNumber")}
            error={errors.cardNumber?.message}
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Expiry (MM/YY)"
              placeholder="12/26"
              maxLength={5}
              {...register("expiryDate")}
              error={errors.expiryDate?.message}
            />
            <Input
              label="CVV"
              type="password"
              placeholder="123"
              maxLength={4}
              {...register("cvv")}
              error={errors.cvv?.message}
            />
          </div>

          <div className="pt-4">
            <Button 
              type="submit" 
              className="w-full h-14 text-lg bg-indigo hover:bg-indigo-light"
              isLoading={isSubmitting}
            >
              Pay $450.00 Securely
            </Button>
            <p className="text-center text-xs text-indigo/40 mt-4 flex items-center justify-center gap-1.5">
              <Lock size={12} /> Encrypted & Secured by Stripe
            </p>
          </div>
        </form>
      </div>

      {/* RIGHT COLUMN: Order Summary (Concierge Bundle) */}
      <div className="lg:col-span-5">
        <div className="glass-panel p-8 rounded-2xl sticky top-32">
          <h3 className="font-serif font-bold text-xl text-indigo-dark mb-6">Order Summary</h3>
          
          <div className="space-y-4 text-sm mb-6 pb-6 border-b border-indigo/10">
            <div className="flex justify-between items-center">
              <span className="text-indigo/70">Host Family Contribution</span>
              <span className="font-medium text-indigo">$250.00</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-indigo/70">Verified Hotel Stay (1 Night)</span>
              <span className="font-medium text-indigo">$120.00</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-indigo/70">Local Transport & Guide</span>
              <span className="font-medium text-indigo">$50.00</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-indigo/70">Platform Trust & Safety Fee</span>
              <span className="font-medium text-indigo">$30.00</span>
            </div>
          </div>

          <div className="flex justify-between items-center mb-8">
            <span className="font-bold text-indigo-dark">Total</span>
            <span className="font-bold text-2xl text-indigo-dark">$450.00</span>
          </div>

          <div className="bg-indigo/5 p-4 rounded-lg text-xs text-indigo/70 leading-relaxed">
            <span className="font-semibold text-indigo">Cancellation Policy:</span> Free cancellation up to 7 days before the event. The "Trust & Safety Fee" is non-refundable to cover background checks.
          </div>
        </div>
      </div>

    </div>
  );
}