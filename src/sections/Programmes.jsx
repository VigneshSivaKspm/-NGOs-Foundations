import { BRAND_CONFIG } from '../config/brand';
import { DemoNotice } from '../components/DemoNotice';
import { ProgrammeExplorer } from '../components/ProgrammeExplorer';
import { SectionHeading } from '../components/SectionHeading';

export function Programmes() {
  return (
    <section
      id="programmes"
      aria-labelledby="programmes-heading"
      className="section-pad bg-white border-y border-[#D8DED2]"
    >
      <div className="container-editorial space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6" data-aos="fade-up">
          <SectionHeading
            headingId="programmes-heading"
            eyebrow="Interactive Programme Showcase"
            title="Many Causes. One Shared Purpose."
            description="Explore a diverse range of community-centred programmes designed to demonstrate the possibilities of meaningful social development."
          />
          <DemoNotice
            text={BRAND_CONFIG.demonstrationNotices.programmes}
            variant="warm"
            className="shrink-0"
          />
        </div>

        <div data-aos="fade-up" data-aos-delay="100">
          <ProgrammeExplorer />
        </div>
      </div>
    </section>
  );
}
