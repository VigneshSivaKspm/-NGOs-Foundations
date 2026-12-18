import { ChartPie, ClipboardCheck } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { TRANSPARENCY_PILLARS } from '../data/resourceAllocation';
import { Button } from '../components/Button';
import { DemoNotice } from '../components/DemoNotice';
import { ResourceAllocation } from '../components/ResourceAllocation';
import { SectionHeading } from '../components/SectionHeading';

export function Transparency() {
  return (
    <section
      id="transparency"
      aria-labelledby="transparency-heading"
      className="section-pad bg-[#E4EDE3]/60 border-b border-[#D8DED2]"
    >
      <div className="container-editorial space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6" data-aos="fade-up">
          <SectionHeading
            headingId="transparency-heading"
            eyebrow="Transparency and Resource Allocation"
            title="Trust Grows Through Transparency."
            description="An annual-report-style demonstration layout presenting clear category definitions, consistent allocation figures and honest governance context."
          />
          <DemoNotice
            text={BRAND_CONFIG.demonstrationNotices.transparency}
            variant="warm"
            className="shrink-0"
          />
        </div>

        {/* Interactive Proportional Visualisation + Accessible Financial Table */}
        <div data-aos="fade-up">
          <ResourceAllocation />
        </div>

        {/* 5 Transparency Information Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4" data-aos="fade-up">
          {TRANSPARENCY_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-[14px] bg-white border border-[#D8DED2] p-5"
            >
              <ClipboardCheck className="w-4 h-4 text-[#125652] mb-2.5" aria-hidden="true" />
              <h3 className="font-display text-[17px] font-semibold text-[#26332D]">
                {pillar.title}
              </h3>
              <p className="text-[13.5px] text-[#606B63] mt-1.5 leading-relaxed">
                {pillar.summary}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <p className="flex items-center gap-2 text-[13.5px] text-[#606B63]">
            <ChartPie className="w-4 h-4 text-[#125652]" aria-hidden="true" />
            <span>
              Does not represent audited financial statements, tax certifications or claim that 100% of funds bypass coordination costs.
            </span>
          </p>
          <Button href="#governance" variant="primary">
            Explore Our Transparency Framework
          </Button>
        </div>
      </div>
    </section>
  );
}
