import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Logo } from '@/components/icons';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Logo className="h-8 w-8 text-primary" />
          <h1 className="text-xl font-bold font-headline">MitraMind</h1>
        </div>
      </header>
      <main className="flex-1 flex flex-col items-center justify-center text-center p-4">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-bold font-headline tracking-tight">
            Unlock a Healthier Mind Through Play
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            MitraMind is a mental wellness platform disguised as fun, engaging
            games. Track your progress, chat with an AI companion, and discover
            insights into your mental wellbeing.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/dashboard">
              Enter MitraMind <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </main>
      <footer className="p-4 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} MitraMind. All rights reserved.</p>
      </footer>
    </div>
  );
}
