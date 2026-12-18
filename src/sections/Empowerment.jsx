import { BriefcaseBusiness } from 'lucide-react';
import { MEDIA } from '../data/mediaRegistry';
import { Button } from '../components/Button';
import { DemoNotice } from '../components/DemoNotice';
import { SectionHeading } from '../components/SectionHeading';

const DEVELOPMENT_AREAS = [
  {
    title: 'Digital Literacy',
    description: 'Introduce technology awareness, safe online habits and foundational digital skills.',
  },
  {
    title: 'Vocational Learning',
    description: 'Present practical skill development concepts tailored to everyday professional environments.',
  },
  {
    title: 'Entrepreneurship Awareness',
    description: 'Explore basic educational information about small-scale planning and community opportunities.',
  },
  {
    title: 'Financial Literacy',
    description: 'Present general educational awareness around budgeting, record organisation and saving habits.',
  },
  {
    title: 'Communication Skills',
    description: 'Explore confident workplace communication and collaborative peer learning.',
  },
  {
    title: 'Community Leadership',
    description: 'Present opportunities for women and adult learners to shape community development discussions.',
  },
];

export function Empowerment() {
  return (
    <section
      id="empowerment"
      aria-labelledby="empowerment-heading"
      className="section-pad bg-white border-b border-[#D8DED2]"
    >
      <div className="container-editorial space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5" data-aos="fade-up">
            <SectionHeading
              headingId="empowerment-heading"
              eyebrow="Women Empowerment & Skill Development • LEO Empower and Evolve"
              title="Skills Create Opportunities. Opportunities Create Possibilities."
              description="A demonstration initiative focused on learning opportunities, professional skill awareness and community participation."
            />

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="rounded-[14px] bg-[#F7F3E8] border border-[#D8DED2] p-4">
                <p className="font-display text-[28px] font-semibold text-[#125652] tabular-nums">
                  120
                </p>
                <p className="text-[13px] text-[#606B63] mt-1">Fictional workshop participants</p>
              </div>
              <div className="rounded-[14px] bg-[#F7F3E8] border border-[#D8DED2] p-4">
                <p className="font-display text-[28px] font-semibold text-[#125652] tabular-nums">
                  16
                </p>
                <p className="text-[13px] text-[#606B63] mt-1">Sample learning workshops</p>
              </div>
              <div className="rounded-[14px] bg-[#F7F3E8] border border-[#D8DED2] p-4">
                <p className="font-display text-[28px] font-semibold text-[#125652] tabular-nums">
                  6
                </p>
                <p className="text-[13px] text-[#606B63] mt-1">Demonstration skill categories</p>
              </div>
              <div className="rounded-[14px] bg-[#F7F3E8] border border-[#D8DED2] p-4">
                <p className="font-display text-[28px] font-semibold text-[#125652] tabular-nums">
                  4
                </p>
                <p className="text-[13px] text-[#606B63] mt-1">Illustrative learning centres</p>
              </div>
            </div>

            <DemoNotice
              text="All figures are fictional. Demonstration workshops do not guarantee income, employment, business success or financial independence."
              variant="warm"
            />

            <div>
              <Button href="#campaigns" variant="primary">
                Explore Empowerment Initiatives
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6" data-aos="fade-up" data-aos-delay="120">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-7 photo-zoom-wrap h-64 sm:h-72 border border-[#D8DED2] shadow-xs">
                <img
                  src={MEDIA.womenShg}
                  alt="Women participating in a collaborative community learning and self-help group meeting"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-5 photo-zoom-wrap h-64 sm:h-72 border border-[#D8DED2] shadow-xs">
                <img
                  src={MEDIA.digitalTools}
                  alt="Adult learners practising computer and digital literacy skills together"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {DEVELOPMENT_AREAS.map((area) => (
                <div
                  key={area.title}
                  className="rounded-[14px] bg-[#F7F3E8]/70 border border-[#D8DED2] p-4"
                >
                  <BriefcaseBusiness
                    className="w-4 h-4 text-[#125652] mb-2"
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-[17px] font-semibold text-[#26332D]">
                    {area.title}
                  </h3>
                  <p className="text-[13.5px] text-[#606B63] mt-1 leading-relaxed">
                    {area.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
