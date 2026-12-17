import { tithiListSchema, type Paksha, type Tithi } from './schema';

type TithiSeed = readonly [paksha: Paksha, name: string, moonImage: string, description: string];

const SEED: readonly TithiSeed[] = [
  ['Shukla', 'Pratipada', 'moon-s-1.png', 'Agni: Called the first or Pratham, this is the best time to conduct any auspicious or religious ritual. The Tithi is ruled by Agni, the Fire God.'],
  ['Shukla', 'Dwitiya', 'moon-s-2.png', 'Brahma: Known as Vidya, according to Vedic Astrology, foundations of buildings and structures can be laid down on this day. Brahma, the God of Creation rules this Tithi.'],
  ['Shukla', 'Tritiya', 'moon-s-3.png', 'Gauri: The day is called Teej and termed most favorable for arranging the Mundan (tonsure) ceremony, cutting hair and nails. Goddess Gauri rules this Tithi.'],
  ['Shukla', 'Chaturthi', 'moon-s-4.png', 'Yama: The Tithi is also termed Chauth and is an ideal day for getting rid of opponents or enemies. Ganesha and Yama, God of Death rule this Tithi.'],
  ['Shukla', 'Panchami', 'moon-s-5.png', 'Naga: Any individual wanting medical consultation or seeking surgery can get it done on this day. The outcome will be positive and successful. The Tithi is ruled by Nag Dev.'],
  ['Shukla', 'Shashthi', 'moon-s-6.png', 'Kartikeya: The time is favorable for celebrating festivals, a special occasion or event. Kartikeya rules this Tithi.'],
  ['Shukla', 'Saptami', 'moon-s-7.png', 'Surya: Anyone can make purchases on this day, or if an individual must undertake a journey, they can do so as they can expect favorable results. The Tithi is ruled by Surya Dev, the Sun God.'],
  ['Shukla', 'Ashtami', 'moon-s-8.png', 'Shiva: A person can emerge successful on any front on this day as it is ruled by Shiva. Worshipping Rudra, an incarnation of Shiva in the Krishna Paksha, is considered to be very auspicious. It is prohibited during Shukla Paksha.'],
  ['Shukla', 'Navami', 'moon-s-9.png', 'Avantika: People should not conduct any auspicious rituals or ceremonies on this day. Maa Avantika rules the Tithi, which is marked by violence and destruction.'],
  ['Shukla', 'Dashmi', 'moon-s-10.png', 'Dharmaraj: The day is considered auspicious for conducting any religious or spiritual ceremony. The Tithi is ruled by Dharmaraj.'],
  ['Shukla', 'Ekadashi', 'moon-s-11.png', 'Mahadev: Fasts and worshipping are carried out on this day as it is considered very auspicious for Hindus and Jains. Mahadev ruled this Tithi.'],
  ['Shukla', 'Dwadashi', 'moon-s-12.png', 'Vishnu: People can conduct religious rituals and ceremonies as the day is ruled by Vishnu.'],
  ['Shukla', 'Triodashshi', 'moon-s-13.png', 'Kamadev: An individual can make friends and celebrate as this day is favorable for sensual pleasures. Kamadev, God of Love rules this day.'],
  ['Shukla', 'Chaturdashi', 'moon-s-14.png', 'Kali: This day is meant for getting rid of evil spirits and negative influences. One can attain enlightenment on this day. Maa Kali rules this Tithi.'],
  ['Shukla', 'Purnima', 'moon-phase-full.png', 'Moon: The day is ideal for conducting fasts and Yagnas. One can listen to and recite religious stories on this day and achieve well. The Tithi is ruled by the Moon.'],
  ['Krishna', 'Pratipada', 'moon-k-1.png', 'Agni: Called the first or Pratham, this is the best time to conduct any auspicious or religious ritual. The Tithi is ruled by Agni, the Fire God.'],
  ['Krishna', 'Dwitiya', 'moon-k-2.png', 'Brahma: Known as Vidya, according to Vedic Astrology, foundations of buildings and structures can be laid down on this day. Brahma, the God of Creation rules this Tithi.'],
  ['Krishna', 'Tritiya', 'moon-k-3.png', 'Gauri: The day is called Teej and termed most favorable for arranging the Mundan (tonsure) ceremony, cutting hair and nails. Goddess Gauri rules this Tithi.'],
  ['Krishna', 'Chaturthi', 'moon-k-4.png', 'Ganesha and Yama: The Tithi is also termed Chauth and is an ideal day for getting rid of opponents or enemies. Ganesha and Yama, God of Death rule this Tithi.'],
  ['Krishna', 'Panchami', 'moon-k-5.png', 'Naga: Any individual wanting medical consultation or seeking surgery can get it done on this day. The outcome will be positive and successful. The Tithi is ruled by Nag Dev.'],
  ['Krishna', 'Shashthi', 'moon-k-6.png', 'Kartikeya: The time is favorable for celebrating festivals, a special occasion or event. Kartikeya rules this Tithi.'],
  ['Krishna', 'Saptami', 'moon-k-7.png', 'Surya: Anyone can make purchases on this day, or if an individual must undertake a journey, they can do so as they can expect favorable results. The Tithi is ruled by Surya Dev, the Sun God.'],
  ['Krishna', 'Ashtami', 'moon-k-8.png', 'Rudra(Shiva): A person can emerge successful on any front on this day as it is ruled by Shiva. Worshipping Rudra, an incarnation of Shiva in the Krishna Paksha, is considered to be very auspicious. It is prohibited during Shukla Paksha.'],
  ['Krishna', 'Navami', 'moon-k-9.png', 'Avantika: People should not conduct any auspicious rituals or ceremonies on this day. Maa Avantika rules the Tithi, which is marked by violence and destruction.'],
  ['Krishna', 'Dashmi', 'moon-k-10.png', 'Dharmaraj: The day is considered auspicious for conducting any religious or spiritual ceremony. The Tithi is ruled by Dharmaraj.'],
  ['Krishna', 'Ekadashi', 'moon-k-11.png', 'Mahadev: Fasts and worshipping are carried out on this day as it is considered very auspicious for Hindus and Jains. Mahadev ruled this Tithi.'],
  ['Krishna', 'Dwadashi', 'moon-k-12.png', 'Vishnu: People can conduct religious rituals and ceremonies as the day is ruled by Vishnu.'],
  ['Krishna', 'Triodashshi', 'moon-k-13.png', 'Kamadev: An individual can make friends and celebrate as this day is favorable for sensual pleasures. Kamadev, God of Love rules this day.'],
  ['Krishna', 'Chaturdashi', 'moon-k-14.png', 'Kali: This day is meant for getting rid of evil spirits and negative influences. One can attain enlightenment on this day. Maa Kali rules this Tithi.'],
  ['Krishna', 'Amavasya', 'moon-phase-ama.png', 'People dedicate this day to Gods and ancestors and indulge in activities to serve them. This can attain favorable results. An individual can fast on this Tithi.'],
];

export const TITHIS: readonly Tithi[] = tithiListSchema.parse(
  SEED.map(([paksha, name, moonImage, description], index) => ({
    number: index + 1,
    paksha,
    name,
    moonImage: `images/${moonImage}`,
    illustration: `images/${name}.jpg`,
    description,
  })),
);

export const DEGREES_PER_TITHI = 12;

/** Maps the Sun–Moon elongation (degrees) to the tithi in effect. */
export function tithiForAngle(angle: number): Tithi | undefined {
  const normalized = ((angle % 360) + 360) % 360;
  return TITHIS[Math.floor(normalized / DEGREES_PER_TITHI)];
}
