"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { guestKycSchema, type GuestKycFormValues } from "@/lib/validations/kyc";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export function GuestKYCForm() {
  // 1. Initialize the strictly typed form
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<GuestKycFormValues>({
    resolver: zodResolver(guestKycSchema),
    defaultValues: {
      agreedToConduct: false,
    },
  });

  // 2. The submit handler (Data here is 100% guaranteed to match GuestKycFormValues)
  const onSubmit = async (data: GuestKycFormValues) => {
    // Simulate API call to our secure backend
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Verified Data ready for Escrow/DB:", data);
  };

  return (
    <div className="max-w-md w-full mx-auto p-8 glass-panel rounded-xl shadow-sm">
      <div className="mb-8">
        <h2 className="text-2xl font-serif font-bold text-indigo-dark mb-2">
          Guest Verification
        </h2>
        <p className="text-sm text-indigo/70">
          To ensure the safety and privacy of our host families, please provide your verified travel details.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Input
          label="Full Legal Name"
          placeholder="As it appears on your passport"
          {...register("fullName")}
          error={errors.fullName?.message}
        />

        <Input
          label="Email Address"
          type="email"
          placeholder="secure@example.com"
          {...register("email")}
          error={errors.email?.message}
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Nationality"
            placeholder="e.g. USA, UK"
            {...register("nationality")}
            error={errors.nationality?.message}
          />
          <Input
            label="Passport Number"
            placeholder="Required for ID match"
            {...register("passportNumber")}
            error={errors.passportNumber?.message}
          />
        </div>

        <div className="flex items-start space-x-3 pt-2">
          <input
            type="checkbox"
            id="agreedToConduct"
            className="mt-1 h-4 w-4 rounded border-indigo/20 text-marigold focus:ring-marigold accent-marigold"
            {...register("agreedToConduct")}
          />
          <label htmlFor="agreedToConduct" className="text-sm text-indigo/80">
            I agree to the <span className="font-semibold text-indigo underline cursor-pointer">Cultural Code of Conduct</span>, including privacy rules regarding photography and attire.
          </label>
        </div>
        {errors.agreedToConduct && (
           <span className="text-xs font-medium text-red-500 block">
             {errors.agreedToConduct.message}
           </span>
        )}

        <Button 
          type="submit" 
          className="w-full mt-4" 
          size="lg"
          isLoading={isSubmitting}
        >
          Submit for Verification
        </Button>
      </form>
    </div>
  );
}