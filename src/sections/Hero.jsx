import { BRAND_CONFIG } from '../config/brand';
import { MEDIA } from '../data/mediaRegistry';
import { Button } from '../components/Button';
import { DemoNotice } from '../components/DemoNotice';
import { GrowthPath } from '../components/GrowthPath';

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#103832] text-[#F7F3E8]"
    >
      {/* Background documentary photography with high-priority load & controlled deep-evergreen overlay */}
      <div className="absolute inset-0">
        <img
          src={MEDIA.heroCommunity}
          alt="Volunteers smiling together outdoors in warm natural morning light during a community gathering"
          fetchPriority="high"
          className="w-full h-full object-cover object-center opacity-45 sm:opacity-50"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#103832] via-[#103832]/88 to-[#103832]/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#103832] via-transparent to-[#103832]/40"
          aria-hidden="true"
        />
      </div>

      {/* Subtle Growth Path motif on desktop */}
      <div className="hidden lg:block absolute right-8 top-12 w-72 pointer-events-none opacity-80">
        <GrowthPath tone="dark" />
      </div>

      <div className="relative z-10 container-editorial pt-14 pb-12 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20">
        <div className="max-w-3xl space-y-6">
          <div
            data-aos="fade-up"
            className="inline-flex items-center gap-2.5 text-[12.5px] sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-[#E6B348]"
          >
            <span className="inline-block w-7 h-[1.5px] bg-[#E6B348]" aria-hidden="true" />
            <span>Change Begins With Us • {BRAND_CONFIG.organisationName}</span>
          </div>

          <h1
            id="hero-heading"
            data-aos="fade-up"
            data-aos-delay="80"
            className="type-hero text-[#F7F3E8]"
          >
            A little kindness.
            <br />
            <span className="text-[#E6B348]">A world of possibilities.</span>
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="150"
            className="type-body text-[#B9D5CE] max-w-2xl"
          >
            Together, communities can create meaningful opportunities for education, wellbeing, inclusion and a more sustainable future. LEO Foundation demonstrates how compassion and thoughtful action can support positive social change.
          </p>

          <div
            data-aos="fade-up"
            data-aos-delay="220"
            className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-2"
          >
            <Button href="#programmes" variant="gold">
              Explore Our Programmes
            </Button>
            <Button href="#volunteers" variant="secondary-light">
              Discover How to Get Involved
            </Button>
          </div>

          <div data-aos="fade-up" data-aos-delay="280" className="pt-2">
            <DemoNotice text={BRAND_CONFIG.demonstrationNotices.hero} variant="dark" />
          </div>
        </div>

        {/* Compact lower programme navigation strip */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-[13.5px] text-[#B9D5CE]">
          <p className="font-medium tracking-wide text-[#F7F3E8]">
            Education &bull; Community Wellbeing &bull; Empowerment &bull; Environment
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#education" className="focus-ring hover:text-[#E6B348] transition-colors">
              Learning Together
            </a>
            <a href="#food-support" className="focus-ring hover:text-[#E6B348] transition-colors">
              Community Table
            </a>
            <a href="#transparency" className="focus-ring hover:text-[#E6B348] transition-colors">
              Transparency
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
