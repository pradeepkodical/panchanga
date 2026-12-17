import { Link } from '@tanstack/react-router';
import { NAV_ITEMS } from '@/app/navigation';
import { cn } from '@/lib/utils';

export function NavMenu({ className }: { className?: string }) {
  return (
    <nav aria-label="Simulations" className={cn('flex flex-wrap gap-1 p-2', className)}>
      {NAV_ITEMS.map((item) => (
        <Link
          key={item.sceneId}
          to="/$sceneId"
          params={{ sceneId: item.sceneId }}
          className="rounded bg-primary px-3 py-2 whitespace-nowrap text-primary-foreground shadow-[0_0_2px_rgb(117_124_130)] transition-all duration-250 hover:bg-brand focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none data-[status=active]:bg-brand-strong"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
