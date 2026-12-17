import { createMemoryHistory, RouterProvider } from '@tanstack/react-router';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { createAppRouter, migrateLegacyHashRoute } from './router';

afterEach(() => window.history.replaceState(null, '', '/'));

function renderAt(path: string) {
  const router = createAppRouter(createMemoryHistory({ initialEntries: [path] }));
  render(<RouterProvider router={router} />);
  return router;
}

describe('app router', () => {
  it('renders the home page with both reference tables', async () => {
    renderAt('/');
    expect(await screen.findByRole('heading', { name: 'Tithi:' })).toBeInTheDocument();
    expect(screen.getByRole('table', { name: /30 tithis/i }).querySelectorAll('tbody tr')).toHaveLength(30);
    expect(screen.getByRole('table', { name: /27 nakshatras/i }).querySelectorAll('tbody tr')).toHaveLength(27);
  });

  it.each(['/heliocentric', '/geocentric', '/nakshatra', '/planets'])(
    'shows an activity and model limitations on %s',
    async (path) => {
      renderAt(path);
      expect(await screen.findByText(/^Try:/)).toBeInTheDocument();
      expect(screen.getByText(/^Simplified model:/)).toBeInTheDocument();
    },
  );

  it('navigates to a simulation, marks its link active and shows the loading state', async () => {
    const user = userEvent.setup();
    const router = renderAt('/');

    const [topNav] = await screen.findAllByRole('navigation', { name: 'Simulations' });
    await user.click(within(topNav!).getByRole('link', { name: 'Helio centric' }));

    expect(await screen.findByRole('heading', { name: 'Point of View from sun' })).toBeInTheDocument();
    expect(router.state.location.pathname).toBe('/heliocentric');
    expect(within(topNav!).getByRole('link', { name: 'Helio centric' })).toHaveAttribute('data-status', 'active');
    expect(screen.getByRole('status')).toHaveTextContent(/loading simulation/i);
    expect(screen.getByRole('button', { name: /animate/i })).toBeDisabled();
  });

  it('uses clean browser URLs for navigation', async () => {
    const user = userEvent.setup();
    window.history.replaceState(null, '', '/');
    const router = createAppRouter();
    const { unmount } = render(<RouterProvider router={router} />);

    const [topNav] = await screen.findAllByRole('navigation', { name: 'Simulations' });
    const link = within(topNav!).getByRole('link', { name: 'Helio centric' });
    expect(link).toHaveAttribute('href', '/heliocentric');
    await user.click(link);
    expect(await screen.findByRole('heading', { name: 'Point of View from sun' })).toBeInTheDocument();
    expect(window.location.pathname).toBe('/heliocentric');
    expect(window.location.hash).toBe('');

    unmount();
    router.history.destroy();
  });

  it('opens the mobile menu and closes it after navigation', async () => {
    const user = userEvent.setup();
    const router = renderAt('/');
    const menuButton = await screen.findByRole('button', { name: 'Open navigation menu' });
    await user.click(menuButton);
    expect(menuButton).toHaveAttribute('aria-expanded', 'true');

    const header = screen.getByRole('banner');
    const menus = within(header).getAllByRole('navigation', { name: 'Simulations' });
    const mobileMenu = menus.at(-1);
    if (!mobileMenu) throw new Error('Mobile navigation was not rendered');
    await user.click(within(mobileMenu).getByRole('link', { name: /^Geo centric$/ }));

    expect(router.state.location.pathname).toBe('/geocentric');
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  });

  it.each(['/not-a-scene', '/geocentric/extra'])('shows the not-found view for %s', async (path) => {
    renderAt(path);
    expect(await screen.findByRole('alert')).toHaveTextContent(/does not exist/i);
  });

  describe('legacy hash links', () => {
    it('converts an old route, including its query and fragment', () => {
      window.history.replaceState({ example: true }, '', '/#/geocentric?view=1#details');
      migrateLegacyHashRoute();
      expect(`${window.location.pathname}${window.location.search}${window.location.hash}`).toBe('/geocentric?view=1#details');
      expect(window.history.state).toEqual({ example: true });
    });

    it.each(['/geocentric#details', '/#details', '/#//example.com/path', '/#/\\example.com/path'])(
      'leaves non-route or unsafe fragments alone: %s',
      (url) => {
        window.history.replaceState(null, '', url);
        const before = window.location.href;
        migrateLegacyHashRoute();
        expect(window.location.href).toBe(before);
      },
    );
  });
});
