import { BookOpen, ShieldCheck } from 'lucide-react';
import { MEDIA } from '../data/mediaRegistry';
import { Button } from '../components/Button';
import { DemoNotice } from '../components/DemoNotice';
import { SectionHeading } from '../components/SectionHeading';

const EDUCATION_PILLARS = [
  {
    title: 'Learning Materials',
    text: 'Present educational resource support concepts such as notebooks, reading materials and learning supplies.',
  },
  {
    title: 'Community Learning Sessions',
    text: 'Show how community spaces may be used for supervised educational activities.',
  },
  {
    title: 'Reading and Literacy',
    text: 'Present reading initiatives designed around language development and learning participation.',
  },
  {
    title: 'Digital Learning Awareness',
    text: 'Explore introductory computer and digital literacy concepts in safe classroom settings.',
  },
  {
    title: 'Learning Mentorship',
    text: 'Present appropriately supervised learning guidance and mentoring concepts.',
  },
];

const EDUCATION_OUTPUTS = [
  { value: '300', label: 'Learners participating in fictional activities' },
  { value: '450', label: 'Educational resource kits (illustrative)' },
  { value: '24', label: 'Illustrative learning sessions' },
  { value: '4', label: 'Demonstration learning locations' },
];

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="section-pad bg-[#FFF0C8]/45 border-b border-[#D8DED2]"
    >
      <div className="container-editorial space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5" data-aos="fade-up">
            <SectionHeading
              headingId="education-heading"
              eyebrow="Featured Education Initiative • LEO Learning Together"
              title="Every Learner Deserves a Chance to Grow."
              description="A demonstration community learning initiative designed around educational resources, shared learning experiences and supportive learning environments."
            />

            <div className="grid grid-cols-2 gap-4 pt-2">
              {EDUCATION_OUTPUTS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[14px] bg-white border border-[#D8DED2] p-4 shadow-xs"
                >
                  <p className="font-display text-[30px] sm:text-[34px] font-semibold text-[#125652] tabular-nums leading-none">
                    {stat.value}
                  </p>
                  <p className="text-[13px] text-[#606B63] mt-2 leading-snug">{stat.label}</p>
                </div>
              ))}
            </div>

            <DemoNotice
              text="Sample programme outputs — fictional demonstration data. Not presented as actual educational achievements."
              variant="warm"
            />
          </div>

          <div className="lg:col-span-6 space-y-4" data-aos="fade-up" data-aos-delay="120">
            <div className="photo-zoom-wrap h-72 sm:h-96 border border-[#D8DED2] shadow-sm">
              <img
                src={MEDIA.educationCoding}
                alt="Students seated by sunlit classroom windows engaged in guided digital learning"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-[14px] bg-white/90 border border-[#D8DED2] p-4 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#125652] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-[13px] text-[#606B63] leading-relaxed">
                <strong className="text-[#26332D]">Child Safeguarding Commitment:</strong> Imagery is illustrative and open-licensed. No children&apos;s personal details are disclosed, no direct visitor-to-child contact is permitted, and no actual child sponsorship is active.
              </p>
            </div>
          </div>
        </div>

        {/* Five Programme Activities */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4" data-aos="fade-up">
          {EDUCATION_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-[16px] bg-white border border-[#D8DED2] p-5 flex flex-col justify-between"
            >
              <div>
                <BookOpen className="w-5 h-5 text-[#125652] mb-3" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="font-display text-[18px] font-semibold text-[#26332D]">
                  {pillar.title}
                </h3>
                <p className="text-[14px] text-[#606B63] mt-2 leading-relaxed">{pillar.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div>
          <Button href="#campaigns" variant="primary">
            Explore Learning Initiatives
          </Button>
        </div>
      </div>
    </section>
  );
}
