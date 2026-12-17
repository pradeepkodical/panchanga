import { describe, expect, it } from 'vitest';
import { TITHIS, tithiForAngle } from './data';
import { tithiSchema } from './schema';

describe('tithiForAngle', () => {
  it('maps each 12° band of elongation to the next tithi', () => {
    expect(tithiForAngle(0)?.name).toBe('Pratipada');
    expect(tithiForAngle(11.9)?.number).toBe(1);
    expect(tithiForAngle(12)?.number).toBe(2);
    expect(tithiForAngle(179)).toMatchObject({ name: 'Purnima', paksha: 'Shukla' });
    expect(tithiForAngle(359)).toMatchObject({ name: 'Amavasya', paksha: 'Krishna' });
  });

  it('wraps angles outside [0, 360)', () => {
    expect(tithiForAngle(360)?.number).toBe(1);
    expect(tithiForAngle(-1)?.number).toBe(30);
  });
});

describe('tithi data', () => {
  it('has 15 tithis per paksha numbered 1..30', () => {
    expect(TITHIS.filter((t) => t.paksha === 'Shukla')).toHaveLength(15);
    expect(TITHIS.map((t) => t.number)).toEqual(Array.from({ length: 30 }, (_, i) => i + 1));
  });

  it('rejects an unknown paksha', () => {
    expect(tithiSchema.safeParse({ ...TITHIS[0], paksha: 'Purnima' }).success).toBe(false);
  });
});
