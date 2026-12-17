import { Link } from '@tanstack/react-router';
import { NAV_ITEMS } from '@/app/navigation';
import { cn } from '@/lib/utils';

export function NavMenu({
  className,
  includeHome = false,
  onNavigate,
}: {
  className?: string;
  includeHome?: boolean;
  onNavigate?: () => void;
}) {
  const linkClass = 'rounded-full px-4 py-2 text-[13px] font-semibold whitespace-nowrap text-[#716a78] transition-colors hover:text-[#3a3044] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d95f1a] data-[status=active]:bg-white data-[status=active]:text-[#d95f1a] data-[status=active]:shadow-[0_4px_14px_rgba(67,38,20,0.08)]';
  return (
    <nav aria-label="Simulations" className={cn('flex flex-wrap items-center gap-1 rounded-[22px] bg-[#f1eee8] p-1', className)}>
      {includeHome && (
        <Link to="/" activeOptions={{ exact: true }} onClick={onNavigate} className={linkClass}>
          Home
        </Link>
      )}
      {NAV_ITEMS.map((item) => (
        <Link
          key={item.sceneId}
          to="/$sceneId"
          params={{ sceneId: item.sceneId }}
          onClick={onNavigate}
          className={linkClass}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
