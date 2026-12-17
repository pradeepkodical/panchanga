import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

// jsdom does not implement scrolling; router scroll restoration calls it on navigation.
vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

afterEach(() => cleanup());
