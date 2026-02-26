import { Navbar } from "@/components/layout/Navbar";
import { WeddingFeed } from "@/features/discovery/WeddingFeed";
import { GuestKYCForm } from "@/features/kyc/GuestKYCForm";

export default function Home() {
  return (
    <div className="min-h-screen bg-ivory">
      {/* 1. The Glassmorphism Navigation */}
      <Navbar />

      <main className="pt-24 pb-16 space-y-24">
        {/* 2. The Discovery Layer (Masonry Grid with AI Scores) */}
        <WeddingFeed />

        {/* 3. The Trust Layer (Strict Zod Validated KYC Form) */}
        <section className="bg-indigo/5 py-16 border-t border-indigo/10">
          <div className="container mx-auto px-6">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-serif font-bold text-indigo-dark mb-4 tracking-tight">
                Trust Layer Demonstration
              </h2>
              <p className="text-indigo/70 max-w-xl mx-auto">
                This is the strict, Zod-validated KYC form. Try submitting it while empty or with invalid data to see our real-time error handling.
              </p>
            </div>
            
            <GuestKYCForm />
            
          </div>
        </section>
      </main>
    </div>
  );
}