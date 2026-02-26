import { Navbar } from "@/components/layout/Navbar";
import { ItineraryDashboard } from "@/features/itinerary/ItineraryDashboard";

export default function ItineraryPage() {
  return (
    <div className="min-h-screen bg-ivory">
      <Navbar />
      <main className="pt-32 pb-24 px-6">
        <ItineraryDashboard />
      </main>
    </div>
  );
}