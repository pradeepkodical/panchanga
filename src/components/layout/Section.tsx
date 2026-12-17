import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function Section({ children, className, ...rest }: { children: ReactNode; className?: string; 'aria-labelledby'?: string }) {
  return (
    <section className={cn('w-full py-7 sm:py-9', className)} {...rest}>
      {children}
    </section>
  );
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('mx-auto max-w-[900px] rounded-[24px] border border-[#eee6e0] bg-white/90 p-6 leading-7 text-[#5d5664] shadow-[0_14px_36px_rgba(67,38,20,0.05)] sm:p-9 [&_p]:my-4', className)}>{children}</div>;
}
