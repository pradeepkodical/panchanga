import { render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { SceneDefinition } from '../engine/types';
import { SimulationView } from './SimulationView';

vi.mock('../engine/images', () => ({ loadImages: vi.fn().mockResolvedValue(new Map()) }));

describe('3D simulation lifecycle', () => {
  it.each([
    ['heliocentric', 'Helio centric', 'Moon is leading Sun by 42°'],
    ['geocentric', 'Geo centric', 'From Earth it appears like Sun is leading Moon by 42°'],
    ['nakshatra', 'Geo centric - stars', 'Moon’s eastward angle from the Sun: 42°'],
    ['planets', 'Geo centric - planets', 'From Earth it appears like Sun is leading Moon by 42°'],
  ])('renders %s and releases graphics resources on unmount', async (id, navLabel, caption) => {
    const renderCanvas = vi.fn().mockReturnValue({ angle: 42, tithi: undefined });
    const dispose = vi.fn();
    const scene: SceneDefinition = {
      id,
      navLabel,
      title: 'Sun',
      description: [],
      speed: { initial: 0.1, min: 0.1, max: 20 },
      showTithiPanel: false,
      assets: [],
      create: () => ({ renderCanvas, dispose, setSpeed: vi.fn() }),
    };

    const { unmount } = render(<SimulationView scene={scene} />);
    expect(await screen.findByText(caption)).toBeInTheDocument();
    expect(renderCanvas).toHaveBeenCalledWith(screen.getByRole('img', { name: `${navLabel} animation of the Sun, Earth and Moon` }));
    unmount();
    expect(dispose).toHaveBeenCalledOnce();
  });

  it.each([[0, 2, 'Bharani'], [324, 27, 'Revati']])('displays the frame nakshatra at %i degrees', async (angle, number, name) => {
    const scene: SceneDefinition = {
      id: 'nakshatra',
      navLabel: 'Geo centric - stars',
      title: 'Sun',
      description: [],
      speed: { initial: 1, min: 1, max: 20 },
      showTithiPanel: false,
      assets: [],
      create: () => ({ renderCanvas: () => ({ angle, tithi: undefined, nakshatra: { number, name } }), dispose: vi.fn(), setSpeed: vi.fn() }),
    };

    render(<SimulationView scene={scene} />);
    expect(await screen.findByText(`Moon’s eastward angle from the Sun: ${angle}°`)).toBeInTheDocument();
    expect(screen.getByText(name)).toBeInTheDocument();
  });

  it('reports rendering failures instead of leaving controls enabled', async () => {
    const scene: SceneDefinition = {
      id: 'heliocentric',
      navLabel: 'Helio centric',
      title: 'Sun',
      description: [],
      speed: { initial: 0.1, min: 0.1, max: 20 },
      showTithiPanel: false,
      assets: [],
      create: () => ({
        renderCanvas: () => { throw new Error('WebGL unavailable'); },
        dispose: vi.fn(),
        setSpeed: vi.fn(),
      }),
    };

    render(<SimulationView scene={scene} />);
    expect(await screen.findByRole('alert')).toHaveTextContent('WebGL unavailable');
    await waitFor(() => expect(screen.getByRole('button', { name: /animate/i })).toBeDisabled());
  });
});
