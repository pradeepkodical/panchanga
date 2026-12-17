import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Full-height page band; alternating bands are white like the original design. */
export function Section({ children, className, ...rest }: { children: ReactNode; className?: string; 'aria-labelledby'?: string }) {
  return (
    <section className={cn('mt-[70px] min-h-screen w-full odd:bg-white', className)} {...rest}>
      {children}
    </section>
  );
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('mx-auto max-w-[900px] px-4 py-2.5 [&_p]:my-4', className)}>{children}</div>;
}
