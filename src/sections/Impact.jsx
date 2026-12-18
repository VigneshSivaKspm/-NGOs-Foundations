import { BRAND_CONFIG } from '../config/brand';
import { IMPACT_METRICS } from '../data/impactMetrics';
import { DemoNotice } from '../components/DemoNotice';
import { ImpactMetric } from '../components/ImpactMetric';
import { ImpactVisualisation } from '../components/ImpactVisualisation';
import { SectionHeading } from '../components/SectionHeading';

export function Impact() {
  return (
    <section
      id="impact"
      aria-labelledby="impact-heading"
      className="section-pad bg-[#F7F3E8] border-b border-[#D8DED2]"
    >
      <div className="container-editorial space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6" data-aos="fade-up">
          <SectionHeading
            headingId="impact-heading"
            eyebrow="Demonstration Social Impact Overview"
            title="Every Action Has a Story Behind It."
            description="Responsible social reporting separates discrete activities, session attendances and participation records—without conflating outputs with verified long-term outcomes."
          />
          <DemoNotice
            text={BRAND_CONFIG.demonstrationNotices.impact}
            variant="warm"
            className="shrink-0"
          />
        </div>

        {/* 8 Foundation-Wide Illustrative Indicators */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {IMPACT_METRICS.map((metric, idx) => (
            <ImpactMetric
              key={metric.id}
              metric={metric}
              delay={Math.min((idx % 4) * 70, 210)}
            />
          ))}
        </div>

        {/* Interactive Activity Breakdown (adds to 68) & Illustrated Impact Map */}
        <div data-aos="fade-up">
          <ImpactVisualisation />
        </div>
      </div>
    </section>
  );
}
