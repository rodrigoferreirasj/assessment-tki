import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { AppHeader } from "@/components/tki/Header";
import Link from "next/link";
import { ArrowRight, BarChart3, Lightbulb, Puzzle } from "lucide-react";

export default function WelcomePage() {
  return (
    <>
      <AppHeader />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12 flex flex-col items-center">
        <section className="text-center max-w-3xl mb-12">
          <h2 className="text-4xl md:text-5xl font-headline font-bold mb-6 text-primary">
            Descubra Seu Estilo de Lidar com Conflitos
          </h2>
          <p className="text-lg md:text-xl text-foreground/80 mb-8">
            O Instrumento Thomas-Kilmann (TKI) ajuda você a entender suas tendências naturais ao enfrentar conflitos. Responda a uma série de perguntas e receba insights personalizados sobre seu perfil.
          </p>
          <Button asChild size="lg" className="shadow-lg hover:shadow-xl transition-shadow duration-300">
            <Link href="/assessment">
              Iniciar Avaliação <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </section>

        <section className="grid md:grid-cols-3 gap-6 lg:gap-8 w-full max-w-5xl">
          <Card className="shadow-md hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Puzzle className="h-6 w-6 text-accent" />
                Avaliação Detalhada
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/70">
                Responda a perguntas situacionais para identificar como você geralmente reage em conflitos.
              </p>
            </CardContent>
          </Card>
          <Card className="shadow-md hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-6 w-6 text-accent" />
                Perfil Personalizado
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/70">
                Visualize seu perfil TKI, mostrando suas pontuações em Competição, Colaboração, Compromisso, Evitação e Acomodação.
              </p>
            </CardContent>
          </Card>
          <Card className="shadow-md hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-6 w-6 text-accent" />
                Insights com IA
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/70">
                Receba descrições e dicas geradas por IA para entender melhor seu estilo e como usá-lo de forma eficaz.
              </p>
            </CardContent>
          </Card>
        </section>
        <footer className="mt-12 text-center text-foreground/60 text-sm">
            <p>&copy; {new Date().getFullYear()} TKI Insights. Todos os direitos reservados.</p>
            <p className="mt-1">Baseado no Thomas-Kilmann Conflict Mode Instrument.</p>
        </footer>
      </main>
    </>
  );
}
