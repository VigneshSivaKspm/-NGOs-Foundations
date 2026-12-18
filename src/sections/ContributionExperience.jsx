import { ContributionPreview } from '../components/ContributionPreview';
import { SectionHeading } from '../components/SectionHeading';

export function ContributionExperience() {
  return (
    <section
      id="contribution-preview"
      aria-labelledby="contribution-heading"
      className="section-pad bg-[#FFF0C8]/45 border-b border-[#D8DED2]"
    >
      <div className="container-editorial space-y-10">
        <div data-aos="fade-up">
          <SectionHeading
            headingId="contribution-heading"
            eyebrow="Demonstration Contribution Experience"
            title="Small Contributions Can Support Bigger Possibilities."
            description="Explore how an NGO website can present thoughtful contribution categories with full clarity—strictly for frontend demonstration with zero payment collection."
          />
        </div>

        <div data-aos="fade-up">
          <ContributionPreview />
        </div>
      </div>
    </section>
  );
}
