import { describe, expect, it } from 'vitest';
import { stepSpeed } from './speed';

const range = { initial: 1, min: 1, max: 20 };

describe('stepSpeed', () => {
  it('scales by 1.2 in either direction', () => {
    expect(stepSpeed(10, 'up', range)).toBeCloseTo(12);
    expect(stepSpeed(12, 'down', range)).toBeCloseTo(10);
  });

  it('clamps to the scene range', () => {
    expect(stepSpeed(19, 'up', range)).toBe(20);
    expect(stepSpeed(1.1, 'down', range)).toBe(1);
  });
});
