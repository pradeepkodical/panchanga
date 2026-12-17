import { Link } from '@tanstack/react-router';
import * as Collapsible from '@radix-ui/react-collapsible';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { assetUrl } from '@/lib/config';
import { NavMenu } from './NavMenu';

export function Topbar() {
  const [open, setOpen] = useState(false);
  return (
    <Collapsible.Root open={open} onOpenChange={setOpen} asChild>
      <header className="fixed top-0 left-0 z-50 w-full border-b border-[#3a3044]/[0.07] bg-[#fbfaf7]/90 shadow-[0_8px_30px_rgba(64,45,34,0.04)] backdrop-blur-[18px]">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-10">
          <div className="flex h-16 items-center justify-between gap-4">
            <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="HSS Panchanga home" onClick={() => setOpen(false)}>
              <img src={assetUrl('images/hss.png')} alt="" className="h-10 w-auto" />
              <span className="text-sm font-bold tracking-[0.04em] text-[#3a3044]">HSS <span className="text-brand-strong">Panchanga</span></span>
            </Link>
            <NavMenu includeHome className="hidden flex-nowrap rounded-full lg:flex" />
            <Collapsible.Trigger
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex size-10 items-center justify-center rounded-xl text-[#5d5664] hover:bg-[#fff1e8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d95f1a] lg:hidden"
            >
              {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
            </Collapsible.Trigger>
          </div>
          <Collapsible.Content className="pb-4 lg:hidden">
            <NavMenu includeHome onNavigate={() => setOpen(false)} className="flex-col items-stretch rounded-2xl [&_a]:rounded-xl [&_a]:px-4 [&_a]:py-3" />
          </Collapsible.Content>
        </div>
      </header>
    </Collapsible.Root>
  );
}
