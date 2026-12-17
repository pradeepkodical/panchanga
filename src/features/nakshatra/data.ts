import { nakshatraListSchema, type Nakshatra } from './schema';

const NAMES = [
  'Ashwini',
  'Bharani',
  'Krittika',
  'Rohini',
  'Mrigasira',
  'Ardra',
  'Punarvasu',
  'Pushya',
  'Ashlesha',
  'Magha',
  'Purva Phalguni',
  'Uttara Phalguni',
  'Hasta',
  'Chitra',
  'Swati',
  'Vishaka',
  'Anuradha',
  'Jyestha',
  'Moola',
  'Purvashada',
  'Uttarashada',
  'Shravana',
  'Dhanistha',
  'Satabhisha',
  'Purvabhadra',
  'Uttarabhadra',
  'Revati',
] as const;

export const NAKSHATRAS: readonly Nakshatra[] = nakshatraListSchema.parse(
  NAMES.map((name, index) => ({ number: index + 1, name })),
);
