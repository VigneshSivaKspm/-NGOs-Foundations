import { MEDIA } from '../data/mediaRegistry';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { VolunteerSelector } from '../components/VolunteerSelector';

export function VolunteerParticipation() {
  return (
    <section
      id="volunteers"
      aria-labelledby="volunteers-heading"
      className="section-pad bg-[#F7F3E8] border-b border-[#D8DED2]"
    >
      <div className="container-editorial space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5" data-aos="fade-up">
            <SectionHeading
              headingId="volunteers-heading"
              eyebrow="Volunteer Participation"
              title="Your Time Can Be Part of Something Meaningful."
              description="Volunteering can take many forms, from supporting community learning and environmental awareness to helping organise resources and communicate meaningful information. LEO Foundation demonstrates different ways people might participate in responsibly coordinated nonprofit initiatives."
            />

            <div>
              <Button href="#contact" variant="primary">
                Explore Volunteer Opportunities
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6" data-aos="fade-up" data-aos-delay="120">
            <div className="photo-zoom-wrap h-64 sm:h-80 border border-[#D8DED2] shadow-sm">
              <img
                src={MEDIA.volunteerWorkshop}
                alt="Volunteers and community educators collaborating together during a learning orientation session"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div data-aos="fade-up">
          <VolunteerSelector />
        </div>
      </div>
    </section>
  );
}
