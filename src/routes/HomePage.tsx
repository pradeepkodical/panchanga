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
            The moment of new Moon, or that point of time when the longitudes of Sun and Moon are equal is called
            ‘amavasya’. The tithi is the time taken by the Moon in increasing its distance from the Sun by 12 degrees.
            The complete revolution of the Moon (29.5 days) occupies 30 tithis for 360 degrees. Since the motions of
            the Sun and Moon are always varying in speed the length of a tithi constantly alters
          </p>
          <p>
            Calculation of Tithi The simplest definition of a tithi is that, it is the phase of Moon on a given time of
            the year (DOY). Since the Moon has a periodicity of 29.5 days and since a year begins with Sunrise at Gudi
            Padwa (the day after the New Moon day at the beginning of spring. In the year 300 AD, spring began on the
            amavasya that heralded the month of Chaitra), in its most simple form the tithi on a specific day of the
            year,
          </p>
          <p>
            tithi(DOY) can be calculated as tithi(DOY) = longitude of Moon – Longitude of Sun (of the orbit of 360° )
          </p>
          <p>
            In order to map it with observable parameters, an additional factor is added into this formulation. The 30
            tithis (from Full Moon to New Moon and back) are given
          </p>
          <p>
            table 1. The waning phase (from Full Moon to New Moon) is called Krishna Paksha and the waxing phase (from
            New Moon to Full Moon) is called Shukla Paksha and the names of tithis are reversed.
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
            The movements of the sun and the moon keep varying in speed. Hence, the length of a Tithi keeps changing. A
            tithi can be upto 26 hours in length, and it can be as less as 21 hours 34 minutes and 24 seconds. The time
            a tithi begins alters with the general time followed in each country.
          </p>
          <p>
            Sometimes a tithi can begin and end on the same day. In that case, there will be two tithis in one day. For
            instance, one may see a Tritiya and Chaturthi on the same day
          </p>
          <p>
            Sometimes a tithi can overlap into the following day. In that case, there will be two same tithis on two
            consecutive days. For instance, it will be Tritiya on Sunday and Monday.
          </p>
          <p>
            Those days that have two Beginning or End points of tithis are regarded as inauspicious. The same applies if
            there are no beginning or end points of tithis.
          </p>
        </Container>
      </Section>

      <Section aria-labelledby="nakshatra-heading">
        <Container>
          <h2 id="nakshatra-heading" className="text-2xl font-bold tracking-tight text-[#30243c]">
            Nakshatra
          </h2>
          <p>
            In order to map this movement in the sky, different paths of the movement of the Moon are divided as per
            the nearest star or constellation. The names of the 27 regions, called the 27 Nakshatras that make this path
            are given in table 2. These are used to define a month. The name of a lunar month is given by the location
            of the Moon on the Full Moon day. Each region is about 13° 20′ in the sky.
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
          In reality moon moves counter clockwise arround earth, Since earth is also spinning it appears that moon is
          lagging from sun.
        </p>
        <NavMenu className="mx-auto w-fit justify-center" />
      </Section>
    </>
  );
}
