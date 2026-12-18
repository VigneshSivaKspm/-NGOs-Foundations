import { MEDIA } from '../data/mediaRegistry';
import { GrowthPath } from '../components/GrowthPath';
import { SectionHeading } from '../components/SectionHeading';

export function Mission() {
  return (
    <section
      id="mission"
      aria-labelledby="mission-heading"
      className="section-pad bg-[#F7F3E8] relative overflow-hidden"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left editorial column */}
          <div className="lg:col-span-6 space-y-6" data-aos="fade-up">
            <SectionHeading
              headingId="mission-heading"
              eyebrow="Mission & Purpose"
              title="Building Opportunities. Strengthening Communities."
            />

            <div className="space-y-4 type-body text-[#606B63]">
              <p>
                Meaningful social development begins with understanding communities and recognising their strengths, experiences and aspirations.
              </p>
              <p>
                LEO Foundation represents a nonprofit organisation concept focused on education, community wellbeing, skill development, environmental responsibility and inclusive participation.
              </p>
              <p className="text-[#26332D] font-medium">
                Our vision is a future where communities have greater opportunities to learn, grow, participate and shape their own development.
              </p>
            </div>

            {/* Distinct editorial blocks rather than identical 3-up cards */}
            <div className="pt-4 space-y-5 border-t border-[#D8DED2]">
              <div className="pl-5 border-l-2 border-[#125652]">
                <h3 className="font-display text-[20px] font-semibold text-[#125652]">
                  Mission
                </h3>
                <p className="text-[15px] text-[#606B63] leading-relaxed mt-1">
                  To demonstrate community-centred social initiatives that support education, dignity, wellbeing, inclusion and sustainable development.
                </p>
              </div>

              <div className="pl-5 border-l-2 border-[#E6B348]">
                <h3 className="font-display text-[20px] font-semibold text-[#26332D]">
                  Vision
                </h3>
                <p className="text-[15px] text-[#606B63] leading-relaxed mt-1">
                  To represent a future where every person has meaningful opportunities to participate, learn and contribute to their community.
                </p>
              </div>

              <div className="pl-5 border-l-2 border-[#AC4635]">
                <h3 className="font-display text-[20px] font-semibold text-[#26332D]">
                  Purpose
                </h3>
                <p className="text-[15px] text-[#606B63] leading-relaxed mt-1">
                  To bring people, resources and thoughtful action together around social challenges that require collaborative and responsible responses.
                </p>
              </div>
            </div>
          </div>

          {/* Right asymmetric 3-perspective photographic composition */}
          <div className="lg:col-span-6 space-y-4" data-aos="fade-up" data-aos-delay="120">
            <div className="photo-zoom-wrap h-64 sm:h-80 shadow-sm border border-[#D8DED2]">
              <img
                src={MEDIA.tamilNaduStudents}
                alt="Students gathered in a Tamil Nadu classroom with language and mathematics lessons on the chalkboard"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="photo-zoom-wrap h-52 sm:h-60 shadow-sm border border-[#D8DED2]">
                <img
                  src={MEDIA.keralaWorkshop}
                  alt="Community coordinator facilitating an interactive collaborative session"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="photo-zoom-wrap h-52 sm:h-60 shadow-sm border border-[#D8DED2]">
                <img
                  src={MEDIA.gardenVolunteers}
                  alt="Volunteers participating in an outdoor community garden care activity"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 pt-2">
              <p className="text-[13px] text-[#606B63]">
                Three illustrative community perspectives: education, collaborative facilitation and environmental participation.
              </p>
              <GrowthPath variant="divider" className="hidden sm:block max-w-[160px] shrink-0" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
