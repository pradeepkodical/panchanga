import { Container, Section } from '@/components/layout/Section';
import { NavMenu } from '@/components/layout/NavMenu';
import { NakshatraTable } from '@/features/nakshatra/components/NakshatraTable';
import { TempleReveal } from '@/features/temple/components/TempleReveal';
import { TithiTable } from '@/features/tithi/components/TithiTable';
import { Link } from '@tanstack/react-router';
import { ArrowRight, MoonStar, Sparkles, Sun } from 'lucide-react';

export function HomePage() {
  return (
    <>
      <section className="relative grid overflow-hidden rounded-[30px] bg-[#30243c] shadow-[0_28px_65px_rgba(48,36,60,0.16)] md:min-h-[430px] md:grid-cols-[1.15fr_0.85fr]" aria-labelledby="home-heading">
        <div className="relative z-10 self-center px-7 py-12 sm:px-12 sm:py-16">
          <p className="flex items-center gap-2 text-[11px] font-extrabold tracking-[0.16em] text-[#ffc493] uppercase">
            <span className="size-2 rounded-full bg-[#f78441] shadow-[0_0_0_4px_rgba(247,132,65,0.14)]" />
            HSS Panchanga · A journey through time
          </p>
          <h1 id="home-heading" className="mt-6 text-4xl leading-[1.08] font-semibold tracking-[-0.055em] text-[#fffaf5] sm:text-5xl lg:text-6xl">
            Discover time.<br /><span className="text-[#ffac70]">Explore the sky.</span>
          </h1>
          <p className="mt-6 max-w-md text-sm leading-7 text-[#ded4df] sm:text-base">
            Explore the movement of the Sun, Earth and Moon, and learn how tithis and nakshatras help describe time.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/$sceneId" params={{ sceneId: 'heliocentric' }} className="inline-flex min-h-12 items-center gap-3 rounded-xl bg-[#f77a31] px-5 text-sm font-bold text-white transition-colors hover:bg-[#e96822] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              Explore the simulations <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a href="#tithi-heading" className="inline-flex min-h-12 items-center gap-3 rounded-xl border border-white/25 px-5 text-sm font-bold text-[#fffaf5] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              Learn about tithi <ArrowRight className="size-4" aria-hidden />
            </a>
          </div>
        </div>
        <div className="relative min-h-[260px] overflow-hidden bg-[radial-gradient(circle_at_center,#f8c493_0%,#e99461_49%,#b65f43_100%)] md:min-h-full" aria-hidden>
          <div className="absolute top-1/2 left-1/2 aspect-square w-[min(74%,330px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#fff8ec]/50 shadow-[0_0_0_22px_rgba(255,246,232,0.08),0_0_0_44px_rgba(255,246,232,0.06)]" />
          <div className="absolute top-1/2 left-1/2 aspect-square w-[min(53%,235px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#fff8ec]/60" />
          <div className="absolute top-1/2 left-1/2 grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/65 bg-[#fff6e8]/85 text-[#c65c2d] shadow-[0_18px_55px_rgba(115,48,36,0.15)] sm:size-32">
            <Sun className="size-12 sm:size-16" strokeWidth={1.2} />
          </div>
          <MoonStar className="absolute top-[20%] left-[20%] size-6 text-[#fff4e3]" />
          <Sparkles className="absolute right-[19%] bottom-[21%] size-5 text-[#fff4e3]" />
        </div>
      </section>

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-[20px] border border-[#f0e5dc] bg-white px-6 py-5 text-sm text-[#716a78] shadow-[0_14px_36px_rgba(67,38,20,0.04)]">
        <span className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-[#fff1e8] text-[#dc6423]"><MoonStar className="size-6" aria-hidden /></span>
        <div><p className="text-[11px] font-extrabold tracking-[0.16em] text-[#bb825f] uppercase">A closer look</p><p className="mt-1 text-lg font-bold text-[#30243c]">The rhythms of the lunar calendar</p></div>
      </div>

      <Section aria-labelledby="tithi-heading" className="scroll-mt-24">
        <Container>
          <p className="text-[11px] font-extrabold tracking-[0.16em] text-[#bb825f] uppercase">Understanding the calendar</p>
          <h2 id="tithi-heading" className="scroll-mt-24 text-3xl font-bold tracking-tight text-[#30243c]">
            Tithi:
          </h2>
          <p>
            A tithi is a lunar-calendar interval based on the Moon’s position relative to the Sun, as seen from Earth.
            Imagine a circle around the sky: each time the Moon moves another 12° eastward relative to the Sun, a new
            tithi begins. There are 30 tithis in a complete cycle from one new Moon to the next.
          </p>
          <p>
            The difference between the Moon’s and Sun’s sky positions is an angle used to find the tithi, not the
            tithi itself. For example, an angle between 12° and 24° falls in the second tithi, Shukla Dwitiya.
          </p>
          <p>
            Shukla Paksha is the waxing half of the cycle, when the Moon appears to grow from new to full. Krishna
            Paksha is the waning half, when it appears to shrink from full to new. The changing appearance is caused
            by our changing view of the Moon’s sunlit half, not by Earth’s shadow except during a lunar eclipse.
          </p>
          <p>
            The notes below describe traditional beliefs and practices associated with tithis. They are cultural
            interpretations, not scientific predictions or medical advice.
          </p>
          <TithiTable />
        </Container>
      </Section>

      <Section aria-labelledby="tithi-length-heading">
        <Container>
          <h2 id="tithi-length-heading" className="text-2xl font-bold tracking-tight text-[#30243c]">
            How long is a Tithi?
          </h2>
          <p>
            A full cycle of Moon phases takes about 29.5 days, so a tithi lasts roughly one day on average. Its actual
            length varies because the Moon’s and Sun’s apparent speeds change.
          </p>
          <p>
            A tithi can change during a calendar day, or the same tithi can be present at sunrise on two consecutive
            days. Its beginning is the same instant everywhere, although local clocks and dates may differ.
          </p>
        </Container>
      </Section>

      <Section aria-labelledby="nakshatra-heading">
        <Container>
          <h2 id="nakshatra-heading" className="text-2xl font-bold tracking-tight text-[#30243c]">
            Nakshatra
          </h2>
          <p>
            A nakshatra is one of 27 traditional divisions of the sky along the Sun’s apparent path, each measuring
            13° 20′. Each is associated with a star or group of stars. The Moon’s position against this background
            determines its nakshatra.
          </p>
          <p>
            The Moon returns to roughly the same position among the stars in about 27.3 days. Its phases take about
            29.5 days to repeat because Earth also moves around the Sun. A tithi compares the Moon with the Sun; a
            nakshatra compares the Moon with the star-based divisions.
          </p>
          <p>
            In some traditions, lunar months are named in relation to the nakshatra near the full Moon.
          </p>
          <NakshatraTable />
        </Container>
      </Section>

      <Section aria-labelledby="temple-heading">
        <Container>
          <h2 id="temple-heading" className="my-4 text-2xl font-bold tracking-tight text-[#30243c]">
            What is this?
          </h2>
          <TempleReveal />
        </Container>
      </Section>

      <Section aria-labelledby="explore-heading" className="text-center">
        <p className="text-[11px] font-extrabold tracking-[0.16em] text-[#bb825f] uppercase">Explore the sky</p>
        <h2 id="explore-heading" className="my-4 text-3xl font-bold tracking-tight text-[#30243c]">
          Choose a point of view<span className="text-primary">.</span>
        </h2>
        <p className="my-4">
          Compare a Sun-centered view with Earth-centered views of the Moon, stars, and planets. Each simulation is a
          simplified model, not a live map of the sky.
        </p>
        <NavMenu className="mx-auto w-fit justify-center" />
      </Section>
    </>
  );
}
