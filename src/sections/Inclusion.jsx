import { Accessibility, Users } from 'lucide-react';
import { MEDIA } from '../data/mediaRegistry';
import { Button } from '../components/Button';
import { DemoNotice } from '../components/DemoNotice';
import { SectionHeading } from '../components/SectionHeading';

const ELDERLY_CATEGORIES = [
  'Community engagement',
  'Social interaction',
  'Intergenerational learning',
  'Digital literacy support concepts',
  'General wellbeing awareness',
  'Community activity participation',
];

const INCLUSION_CATEGORIES = [
  'Accessibility awareness',
  'Inclusive educational environments',
  'Community participation',
  'Accessible event concepts',
  'Assistive resource awareness',
  'Inclusive communication',
];

export function Inclusion() {
  return (
    <section
      id="inclusion"
      aria-labelledby="inclusion-heading"
      className="section-pad bg-gradient-to-b from-[#E4EDE3]/65 to-[#EAD8C8]/45 border-b border-[#D8DED2]"
    >
      <div className="container-editorial space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5" data-aos="fade-up">
            <SectionHeading
              headingId="inclusion-heading"
              eyebrow="Elderly Welfare & Social Inclusion • LEO Together"
              title="Every Person Deserves to Belong."
              description="A demonstration community inclusion initiative designed around dignity, social participation and accessible opportunities."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-[16px] bg-white border border-[#D8DED2] p-5">
                <div className="flex items-center gap-2 text-[#125652] font-semibold text-[13px] uppercase tracking-wider mb-3">
                  <Users className="w-4 h-4" aria-hidden="true" />
                  <span>Elderly Welfare</span>
                </div>
                <ul className="space-y-2 text-[14px] text-[#26332D]">
                  {ELDERLY_CATEGORIES.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E6B348] mt-2 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[16px] bg-white border border-[#D8DED2] p-5">
                <div className="flex items-center gap-2 text-[#125652] font-semibold text-[13px] uppercase tracking-wider mb-3">
                  <Accessibility className="w-4 h-4" aria-hidden="true" />
                  <span>Accessibility &amp; Inclusion</span>
                </div>
                <ul className="space-y-2 text-[14px] text-[#26332D]">
                  {INCLUSION_CATEGORIES.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#125652] mt-2 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-[14px] bg-white border border-[#D8DED2] p-4">
                <p className="font-display text-[26px] font-semibold text-[#125652] tabular-nums">
                  80
                </p>
                <p className="text-[12.5px] text-[#606B63] mt-1">Fictional participants</p>
              </div>
              <div className="rounded-[14px] bg-white border border-[#D8DED2] p-4">
                <p className="font-display text-[26px] font-semibold text-[#125652] tabular-nums">
                  10
                </p>
                <p className="text-[12.5px] text-[#606B63] mt-1">Sample social sessions</p>
              </div>
              <div className="rounded-[14px] bg-white border border-[#D8DED2] p-4">
                <p className="font-display text-[26px] font-semibold text-[#125652] tabular-nums">
                  6
                </p>
                <p className="text-[12.5px] text-[#606B63] mt-1">Accessibility activities</p>
              </div>
            </div>

            <DemoNotice
              text="All figures are fictional. No individual beneficiary histories, medical conditions or disability records are fabricated or collected."
              variant="light"
            />

            <div>
              <Button href="#campaigns" variant="primary">
                Explore Inclusive Community Programmes
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-4" data-aos="fade-up" data-aos-delay="120">
            <div className="sm:col-span-7 photo-zoom-wrap h-72 sm:h-[420px] border border-[#D8DED2] shadow-sm">
              <img
                src={MEDIA.seniorGroup}
                alt="Older adults conversing warmly together in a sunny park community activity"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="sm:col-span-5 photo-zoom-wrap h-72 sm:h-[420px] border border-[#D8DED2] shadow-sm">
              <img
                src={MEDIA.accessibilityRamp}
                alt="Wheelchair-accessible ramp supporting dignified entry at a Tamil Nadu community hall"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
