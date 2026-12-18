import { FAQS } from '../data/faqs';
import { FAQAccordion } from '../components/FAQAccordion';
import { SectionHeading } from '../components/SectionHeading';

export function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="section-pad bg-white border-b border-[#D8DED2]"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-28" data-aos="fade-up">
            <SectionHeading
              headingId="faq-heading"
              eyebrow="Frequently Asked Questions"
              title="Understanding Our Purpose and Participation."
              description="Clear answers regarding the demonstration scope, safeguarding boundaries, privacy protection and non-transactional nature of LEO Foundation."
            />
          </div>

          <div className="lg:col-span-8" data-aos="fade-up" data-aos-delay="80">
            <FAQAccordion items={FAQS} />
          </div>
        </div>
      </div>
    </section>
  );
}
