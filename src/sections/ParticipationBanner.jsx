import { MEDIA } from '../data/mediaRegistry';
import { Button } from '../components/Button';
import { GrowthPath } from '../components/GrowthPath';

export function ParticipationBanner() {
  return (
    <section
      aria-labelledby="participation-banner-heading"
      className="relative overflow-hidden bg-[#103832] text-[#F7F3E8] py-20 sm:py-28"
    >
      <div className="absolute inset-0">
        <img
          src={MEDIA.womenArtisan}
          alt="Women working side by side in bright green agricultural fields in warm daylight"
          loading="lazy"
          className="w-full h-full object-cover opacity-35"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#103832] via-[#103832]/88 to-[#103832]/60"
          aria-hidden="true"
        />
      </div>

      <div className="hidden lg:block absolute right-10 bottom-4 w-72 pointer-events-none opacity-80">
        <GrowthPath tone="dark" />
      </div>

      <div className="relative z-10 container-editorial">
        <div className="max-w-3xl space-y-6" data-aos="fade-up">
          <div className="inline-flex items-center gap-2.5 text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#E6B348]">
            <span className="inline-block w-6 h-[1.5px] bg-[#E6B348]" aria-hidden="true" />
            <span>Roots of Change</span>
          </div>

          <h2
            id="participation-banner-heading"
            className="type-editorial-statement text-[#F7F3E8]"
          >
            Together, we can
            <br />
            grow something
            <br />
            <span className="text-[#E6B348]">meaningful.</span>
          </h2>

          <p className="type-body text-[#B9D5CE] max-w-2xl">
            Explore community initiatives, discover volunteering concepts and understand how thoughtful collaboration can support positive social development.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-2">
            <Button href="#volunteers" variant="gold">
              Explore Ways to Participate
            </Button>
            <Button href="#programmes" variant="secondary-light">
              Discover Our Programmes
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
