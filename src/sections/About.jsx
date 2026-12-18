import { MEDIA } from '../data/mediaRegistry';
import { GrowthPath } from '../components/GrowthPath';
import { SectionHeading } from '../components/SectionHeading';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-pad bg-[#F7F3E8] border-b border-[#D8DED2] relative overflow-hidden"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left photographic composition */}
          <div className="lg:col-span-6 space-y-4" data-aos="fade-up">
            <div className="photo-zoom-wrap h-72 sm:h-96 border border-[#D8DED2] shadow-sm">
              <img
                src={MEDIA.communityGarden}
                alt="Serene South Indian community pavilion surrounded by trees and red stone pathways"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              <div className="sm:col-span-7 photo-zoom-wrap h-48 border border-[#D8DED2] shadow-xs">
                <img
                  src={MEDIA.tamilWorkshop}
                  alt="Participants collaborating during a regional knowledge workshop"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-5 rounded-[16px] bg-[#FFF0C8]/75 border border-[#E6B348]/50 p-5">
                <p className="text-[11.5px] font-semibold uppercase tracking-wider text-[#9B6719]">
                  Organisation Philosophy
                </p>
                <p className="font-display text-[19px] font-medium text-[#26332D] mt-2 leading-snug">
                  &ldquo;Meaningful change grows when people work together.&rdquo;
                </p>
              </div>
            </div>
          </div>

          {/* Right editorial overview */}
          <div className="lg:col-span-6 space-y-5" data-aos="fade-up" data-aos-delay="120">
            <SectionHeading
              headingId="about-heading"
              eyebrow="About LEO Foundation"
              title="Rooted in Humanity. Growing Through Community."
            />

            <div className="space-y-4 type-body text-[#606B63]">
              <p>
                LEO Foundation is a demonstration nonprofit organisation brand built around the principles of human dignity, community participation and meaningful social development.
              </p>
              <p>
                Our concept brings together education, community healthcare awareness, food support, skill development, environmental responsibility and inclusive participation within one professionally organised nonprofit experience.
              </p>
              <p className="text-[#26332D] font-medium">
                We believe communities are more than recipients of assistance. They are participants, decision-makers and contributors to their own development.
              </p>
              <p>
                From educational resources to environmental awareness and community wellbeing, LEO Foundation demonstrates how thoughtfully organised social initiatives can communicate their purpose with clarity, compassion and responsibility.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
              <div className="rounded-[14px] bg-white border border-[#D8DED2] p-5">
                <h3 className="font-display text-[18px] font-semibold text-[#125652]">
                  Mission Statement
                </h3>
                <p className="text-[14px] text-[#606B63] mt-1.5 leading-relaxed">
                  To demonstrate inclusive community development initiatives that recognise human dignity, create meaningful learning opportunities and encourage responsible social participation.
                </p>
              </div>
              <div className="rounded-[14px] bg-white border border-[#D8DED2] p-5">
                <h3 className="font-display text-[18px] font-semibold text-[#125652]">
                  Vision Statement
                </h3>
                <p className="text-[14px] text-[#606B63] mt-1.5 leading-relaxed">
                  To represent a future where communities have meaningful opportunities to develop, participate and thrive through collaborative action.
                </p>
              </div>
            </div>

            <GrowthPath variant="divider" className="pt-2" />
          </div>
        </div>
      </div>
    </section>
  );
}
