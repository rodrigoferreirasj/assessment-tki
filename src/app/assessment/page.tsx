import { AppHeader } from "@/components/tki/Header";
import { AssessmentFlow } from "@/components/tki/AssessmentFlow";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";


export default function AssessmentPage() {
  return (
    <>
      <AppHeader />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12 flex flex-col items-center justify-center">
         <AssessmentFlow />
      </main>
       <footer className="py-6 text-center text-foreground/60 text-sm border-t border-border/50">
        <p>&copy; {new Date().getFullYear()} TKI Insights. Todos os direitos reservados.</p>
      </footer>
    </>
  );
}
