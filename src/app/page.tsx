
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { AppHeader } from "@/components/tki/Header";
import AppFooter from "@/components/layout/AppFooter";
import Link from "next/link";
import { ArrowRight, BarChart3, Lightbulb, Puzzle, Loader2 } from "lucide-react";
import { UserDataModal } from '@/components/tki/UserDataModal';
import { cn } from '@/lib/utils';

export default function WelcomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false); // New state for loading
  const router = useRouter();

  const handleStartAssessment = () => {
    setIsModalOpen(true);
  };

  const handleModalSubmit = () => {
    // The modal itself handles setting user data to context
    setIsModalOpen(false); // Close modal first
    setIsNavigating(true); // Show loading state
    router.push('/assessment');
  };

  if (isNavigating) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <AppHeader />
        <main className="flex-grow container mx-auto px-4 py-8 md:py-12 flex flex-col items-center justify-center text-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
          <p className="text-xl text-foreground/80">Carregando avaliação...</p>
          <p className="text-sm text-foreground/60 mt-2">Por favor, aguarde um momento.</p>
        </main>
        <div className="mt-auto w-full">
          <AppFooter />
        </div>
      </div>
    );
  }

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
          <Button onClick={handleStartAssessment} size="lg" className="shadow-lg hover:shadow-xl transition-shadow duration-300">
            Iniciar Avaliação <ArrowRight className="ml-2 h-5 w-5" />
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
                Entenda os Estilos TKI
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/70">
                Conheça as características, vantagens e desvantagens de cada um dos cinco estilos de resolução de conflitos.
              </p>
            </CardContent>
          </Card>
        </section>
        <div className="mt-auto w-full pt-12">
            <AppFooter showTKIBasis={true} />
        </div>
      </main>
      <UserDataModal 
        isOpen={isModalOpen} 
        onOpenChange={(isOpen) => {
            if (!isOpen && !isNavigating) { // Prevent closing modal if navigating
                 setIsModalOpen(false);
            } else if (isOpen) {
                 setIsModalOpen(true);
            }
        }}
        onFormSubmit={handleModalSubmit}
      />
    </>
  );
}
