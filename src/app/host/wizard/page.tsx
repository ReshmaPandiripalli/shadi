import { Navbar } from "@/components/layout/Navbar";
import { HostWizard } from "@/features/host/HostWizard";

export default function HostWizardPage() {
  return (
    <div className="min-h-screen bg-ivory">
      <Navbar />
      <main className="pt-32 pb-16 px-6">
        <HostWizard />
      </main>
    </div>
  );
}