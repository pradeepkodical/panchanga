import { Outlet } from '@tanstack/react-router';
import { Topbar } from './Topbar';

export function AppLayout() {
  return (
    <>
      <Topbar />
      <main className="page-shell min-h-screen overflow-x-hidden">
        <div className="mx-auto max-w-[1180px] px-5 pt-24 pb-16 sm:px-8 sm:pt-28 lg:px-10">
          <Outlet />
          <footer className="mt-14 flex flex-wrap justify-between gap-3 border-t border-[#eae2dc] pt-5 text-xs text-[#8d828b]">
            <span>HSS Panchanga</span>
            <span>Exploring time and the sky</span>
            <span>Created by Pradeep Kodical</span>
            <a href="https://svs.gsfc.nasa.gov/2915" className="hover:underline">Earth imagery: NASA</a>
          </footer>
        </div>
      </main>
    </>
  );
}
