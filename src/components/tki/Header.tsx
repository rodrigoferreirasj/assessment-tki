
'use client';

import { BrainCircuit, UserCircle2, Briefcase, Building, Mail, Phone, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { useUser } from '@/contexts/UserContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function AppHeader() {
  const { userData } = useUser();

  return (
    <header className={cn(
      "py-3 px-4 md:px-6 border-b border-border/80 shadow-sm sticky top-0 bg-primary text-primary-foreground z-50",
      "print:hidden"
    )}>
      <div className="container mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <BrainCircuit className="h-7 w-7 sm:h-8 sm:w-8 text-primary-foreground/90 group-hover:text-primary-foreground transition-colors" />
          <h1 className="text-xl sm:text-2xl font-headline font-semibold text-primary-foreground group-hover:text-primary-foreground/90 transition-colors">
            TKI Insights
          </h1>
        </Link>
        {userData && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-2 text-xs sm:text-sm text-primary-foreground/90 hover:bg-primary-foreground/10 hover:text-primary-foreground focus-visible:ring-primary-foreground/50 focus-visible:ring-offset-primary">
                <UserCircle2 className="h-4 w-4 sm:h-5 sm:w-5" />
                <span>{userData.fullName} - {userData.position}</span>
                <ChevronDown className="h-3 w-3 opacity-80" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-64 mr-4 mt-1 border-border/50" align="end">
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{userData.fullName}</p>
                  <p className="text-xs leading-none text-muted-foreground">{userData.email}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="flex items-center gap-2 cursor-default">
                <Building className="h-4 w-4 text-muted-foreground" />
                <span>{userData.company}</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center gap-2 cursor-default">
                <Briefcase className="h-4 w-4 text-muted-foreground" />
                <span>{userData.position}</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="flex items-center gap-2 cursor-default">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>{userData.email}</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center gap-2 cursor-default">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>{userData.whatsapp}</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </header>
  );
}
