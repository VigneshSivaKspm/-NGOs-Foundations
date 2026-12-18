import { Quote } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { COMMUNITY_FEEDBACK } from '../data/communityFeedback';
import { DemoNotice } from '../components/DemoNotice';
import { SectionHeading } from '../components/SectionHeading';

export function CommunityFeedback() {
  return (
    <section
      id="feedback"
      aria-labelledby="feedback-heading"
      className="section-pad bg-[#E4EDE3]/55 border-b border-[#D8DED2]"
    >
      <div className="container-editorial space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6" data-aos="fade-up">
          <SectionHeading
            headingId="feedback-heading"
            eyebrow="Community Feedback"
            title="Meaningful Participation Begins With Listening."
            description="Illustrative reflections demonstrating how community voices can be presented with restraint and respect."
          />
          <DemoNotice
            text={BRAND_CONFIG.demonstrationNotices.feedback}
            variant="warm"
            className="shrink-0"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-aos="fade-up">
          {COMMUNITY_FEEDBACK.map((item) => (
            <figure
              key={item.id}
              className="rounded-[18px] bg-white border border-[#D8DED2] p-6 sm:p-7 shadow-xs flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <Quote className="w-6 h-6 text-[#E6B348]" strokeWidth={1.75} aria-hidden="true" />
                  <span className="text-[11.5px] font-semibold uppercase tracking-wider text-[#9B6719]">
                    {item.context}
                  </span>
                </div>
                <blockquote className="font-display text-[19px] sm:text-[21px] leading-relaxed text-[#26332D]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>
              <figcaption className="text-[13.5px] font-semibold text-[#125652] pt-3 border-t border-[#D8DED2]/70">
                — {item.attribution}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
