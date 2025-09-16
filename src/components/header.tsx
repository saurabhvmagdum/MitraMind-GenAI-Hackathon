'use client';

import { SidebarTrigger } from '@/components/ui/sidebar';
import { Logo } from '@/components/icons';
import { useAiMode } from '@/context/ai-mode-context';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export function Header() {
  const { handleLogoClick, isAiModeUnlocked } = useAiMode();
  return (
    <div className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
      <SidebarTrigger className="md:hidden" />
      <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
        <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
           <div
            onClick={(e) => {
              // Prevent link navigation on click to allow triple-click
              e.preventDefault();
              handleLogoClick();
            }}
            className="cursor-pointer"
            aria-label="Triple-click to toggle hidden AI mode"
            >
                <Logo className="h-6 w-6 text-primary" />
            </div>
          <span className="font-headline text-lg">MitraMind</span>
        </Link>
        <div className='ml-auto'>
            {isAiModeUnlocked && (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <Badge variant="outline" className="border-accent text-accent">AI+ Unlocked</Badge>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Direct AI suggestions are enabled.</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
        </div>
      </div>
    </div>
  );
}
