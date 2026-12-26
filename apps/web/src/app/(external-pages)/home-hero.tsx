import { ArrowRight, Globe, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export function HomeHero() {
  return (
    <section className="bg-[#1A237E] text-white">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:py-32">
        <Badge className="mb-6 bg-[#FBC02D] text-[#1A237E]">
          NEXA Ecosystem
        </Badge>

        <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">
          NEXA
        </h1>

        <h2 className="mt-4 text-2xl font-semibold sm:text-4xl">
          Next Opportunity for Africa
        </h2>

        <p className="mt-5 text-xl text-[#FBC02D]">
          Smarter, Faster, Together.
        </p>

        <p className="mt-6 max-w-2xl text-lg text-white/90">
          One connected digital ecosystem for Africa
          and the world. Discover opportunities, develop
          skills, grow businesses and connect with
          the global economy.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Button
            asChild
            size="lg"
            className="bg-[#FBC02D] text-[#1A237E] hover:bg-[#e5ac27]"
          >
            <Link href="/sign-up">
              Join NEXA
              <ArrowRight className="ml-2 size-5" />
            </Link>
          </Button>

          <Button
            asChild
            size="lg"
            variant="outline"
            className="bg-white text-[#1A237E]"
          >
            <Link href="/sign-in">
              Sign In
            </Link>
          </Button>
        </div>

        <div className="mt-12 flex flex-wrap gap-6">
          <div className="flex items-center gap-2">
            <Globe className="text-[#FBC02D]" />
            Africa to the World
          </div>

          <div className="flex items-center gap-2">
            <ShieldCheck className="text-[#FBC02D]" />
            Unified Identity
          </div>
        </div>

        <div className="mt-12 border-t border-white/20 pt-6">
          <p className="text-sm font-semibold tracking-wide">
            ONE PLATFORM. ONE IDENTITY.
            ONE SECURITY FOUNDATION.
            MANY CONNECTED DIVISIONS.
          </p>
        </div>
      </div>
    </section>
  );
}