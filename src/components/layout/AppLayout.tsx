import { Outlet } from '@tanstack/react-router';
import { Topbar } from './Topbar';

export function AppLayout() {
  return (
    <>
      <Topbar />
      <main className="overflow-x-hidden">
        <Outlet />
      </main>
    </>
  );
}
