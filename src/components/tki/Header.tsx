
'use client';

import { BrainCircuit, UserCircle2 } from 'lucide-react';
import Link from 'next/link';
import { useUser } from '@/contexts/UserContext';

export function AppHeader() {
  const { userData } = useUser();

  return (
    <header className="py-4 px-4 md:px-6 border-b border-border/50 shadow-sm sticky top-0 bg-background/95 backdrop-blur z-50">
      <div className="container mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <BrainCircuit className="h-7 w-7 sm:h-8 sm:w-8 text-primary group-hover:text-primary/80 transition-colors" />
          <h1 className="text-xl sm:text-2xl font-headline font-semibold text-foreground group-hover:text-foreground/80 transition-colors">
            TKI Insights
          </h1>
        </Link>
        {userData && (
          <div className="flex items-center gap-2 text-xs sm:text-sm text-foreground/70">
            <UserCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-primary/80" />
            <span>{userData.fullName} - {userData.company}</span>
          </div>
        )}
      </div>
    </header>
  );
}
