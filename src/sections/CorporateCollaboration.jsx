import { Globe, ShieldCheck } from 'lucide-react';
import {
  COLLABORATION_CATEGORIES,
  COLLABORATION_FRAMEWORK,
} from '../data/collaborationModels';
import { MEDIA } from '../data/mediaRegistry';
import { Button } from '../components/Button';
import { DemoNotice } from '../components/DemoNotice';
import { SectionHeading } from '../components/SectionHeading';

export function CorporateCollaboration() {
  return (
    <section
      id="csr-collaboration"
      aria-labelledby="csr-heading"
      className="section-pad bg-white border-b border-[#D8DED2]"
    >
      <div className="container-editorial space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5" data-aos="fade-up">
            <SectionHeading
              headingId="csr-heading"
              eyebrow="Corporate Social Responsibility Collaboration"
              title="When Organisations and Communities Work Together."
              description="Organisations may explore social responsibility initiatives that align with community priorities, responsible resource use and meaningful participation. LEO Foundation demonstrates how nonprofit organisations can present structured collaboration opportunities."
            />

            <div className="rounded-[14px] bg-[#FFF0C8]/75 border border-[#E6B348]/50 p-4 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#9B6719] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-[13.5px] text-[#26332D] leading-relaxed">
                <strong>CSR Integrity Notice:</strong> This demonstration does not claim CSR-1 registration, government approvals, verified CSR funding eligibility or corporate sponsorship agreements. No real corporate logos are displayed.
              </p>
            </div>

            <div>
              <Button href="#contact" variant="primary">
                Explore Collaboration Concepts
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6" data-aos="fade-up" data-aos-delay="100">
            <div className="photo-zoom-wrap h-64 sm:h-80 border border-[#D8DED2] shadow-sm">
              <img
                src={MEDIA.salemWorkshop}
                alt="Organisational coordinators and community representatives seated in a collaborative planning discussion"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* 6 Collaboration Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" data-aos="fade-up">
          {COLLABORATION_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="rounded-[16px] bg-[#F7F3E8]/70 border border-[#D8DED2] p-5"
            >
              <Globe className="w-4 h-4 text-[#125652] mb-2.5" aria-hidden="true" />
              <h3 className="font-display text-[19px] font-semibold text-[#26332D]">
                {cat.title}
              </h3>
              <p className="text-[14px] text-[#606B63] mt-1.5 leading-relaxed">
                {cat.description}
              </p>
            </div>
          ))}
        </div>

        {/* Illustrative 6-step Collaboration Framework */}
        <div
          className="rounded-[20px] bg-[#E4EDE3]/60 border border-[#D8DED2] p-6 sm:p-8 space-y-6"
          data-aos="fade-up"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="font-display text-[22px] font-semibold text-[#26332D]">
              Illustrative Collaboration Framework
            </h3>
            <DemoNotice text="Conceptual coordination sequence — demonstration only." variant="light" />
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {COLLABORATION_FRAMEWORK.map((item) => (
              <li
                key={item.step}
                className="rounded-[14px] bg-white border border-[#D8DED2] p-4"
              >
                <span className="text-[12px] font-semibold text-[#9B6719]">{item.step}</span>
                <p className="font-display text-[16px] font-semibold text-[#125652] mt-1">
                  {item.title}
                </p>
                <p className="text-[13px] text-[#606B63] mt-1.5 leading-snug">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
