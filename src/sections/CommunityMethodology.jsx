import { GrowthPath } from '../components/GrowthPath';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { SectionHeading } from '../components/SectionHeading';

export function CommunityMethodology() {
  return (
    <section
      id="methodology"
      aria-labelledby="methodology-heading"
      className="section-pad bg-[#E4EDE3]/50 border-b border-[#D8DED2] relative overflow-hidden"
    >
      <div className="container-editorial space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6" data-aos="fade-up">
          <SectionHeading
            headingId="methodology-heading"
            eyebrow="Community Development Methodology"
            title="Change Is Stronger When Communities Shape It."
            description="A collaborative, seven-stage community cycle built on shared listening, local agency and continuous reflection—never one-directional decision-making."
          />
          <GrowthPath variant="divider" className="hidden lg:block max-w-[240px] shrink-0" />
        </div>

        <ProcessTimeline />
      </div>
    </section>
  );
}
