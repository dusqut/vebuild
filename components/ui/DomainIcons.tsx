import {
  ShoppingBag,
  Workflow,
  Megaphone,
  Server,
  Store,
  UtensilsCrossed,
  Briefcase,
  Truck,
  Rocket,
} from 'lucide-react';
import type { SolutionIconKey } from '@/lib/data/solutions';
import type { IndustryIconKey } from '@/lib/data/industries';

export function SolutionIcon({
  icon,
  className = 'h-5 w-5',
}: {
  icon: SolutionIconKey;
  className?: string;
}) {
  switch (icon) {
    case 'commerce':
      return <ShoppingBag className={className} aria-hidden="true" />;
    case 'automation':
      return <Workflow className={className} aria-hidden="true" />;
    case 'marketing':
      return <Megaphone className={className} aria-hidden="true" />;
    case 'technology':
      return <Server className={className} aria-hidden="true" />;
  }
}

export function IndustryIcon({
  icon,
  className = 'h-5 w-5',
}: {
  icon: IndustryIconKey;
  className?: string;
}) {
  switch (icon) {
    case 'retail':
      return <Store className={className} aria-hidden="true" />;
    case 'hospitality':
      return <UtensilsCrossed className={className} aria-hidden="true" />;
    case 'professional':
      return <Briefcase className={className} aria-hidden="true" />;
    case 'distribution':
      return <Truck className={className} aria-hidden="true" />;
    case 'startups':
      return <Rocket className={className} aria-hidden="true" />;
  }
}
