import { BrainCircuit } from 'lucide-react';
import Link from 'next/link';

export function AppHeader() {
  return (
    <header className="py-6 px-4 md:px-6 border-b border-border/50 shadow-sm sticky top-0 bg-background/95 backdrop-blur z-50">
      <div className="container mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <BrainCircuit className="h-8 w-8 text-primary group-hover:text-primary/80 transition-colors" />
          <h1 className="text-2xl font-headline font-semibold text-foreground group-hover:text-foreground/80 transition-colors">
            TKI Insights
          </h1>
        </Link>
      </div>
    </header>
  );
}
