import { SCENES } from '@/features/simulation/scenes';

export interface NavItem {
  sceneId: string;
  label: string;
}

export const NAV_ITEMS: readonly NavItem[] = SCENES.map((s) => ({ sceneId: s.id, label: s.navLabel }));
