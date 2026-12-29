import { redirect } from "next/navigation";
import CloudScene from "@/components/login/cloudbg";
import OnboardingForm from "@/components/login/Onboardingform";
import { DASHBOARD_SSO, DASHBOARD_URL } from "@/lib/dashboard";

export default function OnboardingPage() {
  // Until the dashboard can take the answers, its own welcome steps are the ones that save them.
  if (!DASHBOARD_SSO) redirect(`${DASHBOARD_URL}/welcome`);

  return (
    <main className="relative w-full min-h-screen overflow-hidden">
      {/* GPU CLOUD BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <CloudScene />
      </div>

      {/* CONTENT LAYER */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-12">
        <OnboardingForm />
      </div>
    </main>
  );
}
