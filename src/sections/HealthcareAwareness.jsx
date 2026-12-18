import { HeartPulse, ShieldAlert } from 'lucide-react';
import { MEDIA } from '../data/mediaRegistry';
import { Button } from '../components/Button';
import { DemoNotice } from '../components/DemoNotice';
import { SectionHeading } from '../components/SectionHeading';

const HEALTH_ACTIVITIES = [
  'General health awareness',
  'Personal hygiene education',
  'Community sanitation awareness',
  'Preventive health information',
  'Accessible healthcare communication',
  'Professional health camp coordination concepts',
  'Community wellbeing education',
  'Awareness of appropriate medical support services',
];

export function HealthcareAwareness() {
  return (
    <section
      id="healthcare"
      aria-labelledby="healthcare-heading"
      className="section-pad bg-[#E4EDE3]/65 border-b border-[#D8DED2]"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left photograph & output panel */}
          <div className="lg:col-span-6 space-y-5 order-2 lg:order-1" data-aos="fade-up">
            <div className="photo-zoom-wrap h-72 sm:h-96 border border-[#D8DED2] shadow-sm">
              <img
                src={MEDIA.healthcareCheckup}
                alt="Community members seated in dialogue during an organised neighbourhood health awareness session"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-[14px] bg-white border border-[#D8DED2] p-4">
                <p className="font-display text-[26px] sm:text-[30px] font-semibold text-[#125652] tabular-nums">
                  8
                </p>
                <p className="text-[12.5px] text-[#606B63] mt-1">Sample awareness sessions</p>
              </div>
              <div className="rounded-[14px] bg-white border border-[#D8DED2] p-4">
                <p className="font-display text-[26px] sm:text-[30px] font-semibold text-[#125652] tabular-nums">
                  400
                </p>
                <p className="text-[12.5px] text-[#606B63] mt-1">Fictional attendances</p>
              </div>
              <div className="rounded-[14px] bg-white border border-[#D8DED2] p-4">
                <p className="font-display text-[26px] sm:text-[30px] font-semibold text-[#125652] tabular-nums">
                  4
                </p>
                <p className="text-[12.5px] text-[#606B63] mt-1">Illustrative locations</p>
              </div>
            </div>

            <DemoNotice
              text="Fictional demonstration outputs only. No actual medical camps, clinical services or hospital partnerships are claimed."
              variant="light"
            />
          </div>

          {/* Right editorial details */}
          <div className="lg:col-span-6 space-y-6 order-1 lg:order-2" data-aos="fade-up" data-aos-delay="100">
            <SectionHeading
              headingId="healthcare-heading"
              eyebrow="Community Healthcare Awareness • LEO Community Wellbeing"
              title="Health Information Can Make a Meaningful Difference."
              description="A demonstration initiative focused on understandable healthcare awareness, hygiene education and community access to appropriate professional information."
            />

            <div className="rounded-[16px] bg-white border border-[#D8DED2] p-6">
              <div className="flex items-center gap-2 text-[#125652] font-semibold text-[13.5px] uppercase tracking-wider mb-4">
                <HeartPulse className="w-4 h-4" aria-hidden="true" />
                <span>Illustrative Activity Categories</span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[14.5px] text-[#26332D]">
                {HEALTH_ACTIVITIES.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D6A61] mt-2 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[14px] bg-[#FFF0C8]/75 border border-[#E6B348]/50 p-4 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-[#9B6719] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-[13.5px] text-[#26332D] leading-relaxed">
                <strong>Healthcare Integrity Notice:</strong> LEO Foundation does not provide medical diagnoses, treatment recommendations, appointment booking or medical data collection. Actual clinical services require appropriately qualified healthcare professionals.
              </p>
            </div>

            <div>
              <Button href="#campaigns" variant="primary">
                Explore Wellbeing Awareness
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
