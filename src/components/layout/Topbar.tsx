import { Link } from '@tanstack/react-router';
import { assetUrl } from '@/lib/config';
import { NavMenu } from './NavMenu';

export function Topbar() {
  return (
    <header className="fixed top-0 left-0 z-10 w-full border-b border-brand-strong/30 backdrop-blur-md">
      <div className="flex items-center px-6">
        <Link to="/" className="flex items-center gap-2" aria-label="HSS Panchanga home">
          <img src={assetUrl('images/hss.png')} alt="" className="h-[60px] w-auto" />
          <h2 className="hidden pl-2 text-2xl font-bold text-brand-strong md:block">HSS - Panchanga - Tithi</h2>
        </Link>
        <NavMenu className="min-w-0 flex-1 flex-nowrap justify-end overflow-x-auto" />
      </div>
    </header>
  );
}
