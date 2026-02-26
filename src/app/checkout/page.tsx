import { Navbar } from "@/components/layout/Navbar";
import { CheckoutFlow } from "@/features/checkout/CheckoutFlow";

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-ivory">
      <Navbar />
      <main className="pt-32 pb-24 px-6">
        <CheckoutFlow />
      </main>
    </div>
  );
}