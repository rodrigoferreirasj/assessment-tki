
import { AppHeader } from "@/components/tki/Header";
import { AssessmentFlow } from "@/components/tki/AssessmentFlow";
import AppFooter from "@/components/layout/AppFooter"; // Import the new footer
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";


export default function AssessmentPage() {
  return (
    <>
      <AppHeader />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12 flex flex-col items-center justify-center">
         <AssessmentFlow />
      </main>
      <div className="mt-auto w-full"> {/* Ensure footer is pushed down */}
        <AppFooter />
      </div>
    </>
  );
}
