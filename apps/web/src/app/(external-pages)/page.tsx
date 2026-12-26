import { Separator } from '@/components/ui/separator';
import {
  UserRound,
  Brain,
  Briefcase,
  GraduationCap,
  Store,
  Globe
} from 'lucide-react';

import { HomeCTA } from './home-cta';
import { HomeFeatures, type HomeFeature } from './home-features';
import { HomeHero } from './home-hero';

const features: HomeFeature[] = [
  {
    icon: UserRound,
    title: 'NEXA Identity',
    description: 'One digital identity across the NEXA ecosystem.',
  },
  {
    icon: Brain,
    title: 'NEXA AI',
    description: 'Intelligent tools for productivity and growth.',
  },
  {
    icon: Briefcase,
    title: 'Career & Opportunities',
    description: 'Discover jobs, training and opportunities.',
  },
  {
    icon: GraduationCap,
    title: 'NEXA Learning',
    description: 'Develop skills and access education.',
  },
  {
    icon: Store,
    title: 'Business & Marketplace',
    description: 'Connect businesses, buyers and sellers.',
  },
  {
    icon: Globe,
    title: 'Global Ecosystem',
    description: 'Connecting Africa to global opportunities.',
  },
];

export default function HomePage() {
  return (
    <div>
      <div className="flex justify-center py-6">
        <img
          src="/logos/NEXA-logo.png"
          alt="NEXA Logo"
          className="h-28 w-auto object-contain"
        />
      </div>

      <HomeHero />
      <Separator />
      <HomeFeatures features={features} />

      <div className="border-t bg-muted/10">
        <HomeCTA />
      </div>
    </div>
  );
}