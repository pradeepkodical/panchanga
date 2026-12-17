import { Container, Section } from '@/components/layout/Section';
import { NavMenu } from '@/components/layout/NavMenu';
import { NakshatraTable } from '@/features/nakshatra/components/NakshatraTable';
import { TempleReveal } from '@/features/temple/components/TempleReveal';
import { TithiTable } from '@/features/tithi/components/TithiTable';

export function HomePage() {
  return (
    <>
      <Section aria-labelledby="tithi-heading">
        <Container>
          <h1 id="tithi-heading" className="font-bold">
            Tithi:
          </h1>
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
          <h2 id="tithi-length-heading" className="font-bold">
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
          <h2 id="nakshatra-heading" className="font-bold">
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
          <h2 id="temple-heading" className="my-4 text-lg font-bold">
            What is this?
          </h2>
          <TempleReveal />
        </Container>
      </Section>

      <Section aria-labelledby="explore-heading" className="py-2 text-center">
        <h2 id="explore-heading" className="my-4 text-lg font-bold">
          Point of View from earth
        </h2>
        <p className="my-4">
          In reality moon moves counter clockwise arround earth, Since earth is also spinning it appears that moon is
          lagging from sun.
        </p>
        <NavMenu className="justify-center" />
      </Section>
    </>
  );
}
