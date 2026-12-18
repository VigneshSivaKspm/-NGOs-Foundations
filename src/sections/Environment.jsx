import { Droplets, Leaf, Recycle, Sprout, Trees } from 'lucide-react';
import { MEDIA } from '../data/mediaRegistry';
import { Button } from '../components/Button';
import { DemoNotice } from '../components/DemoNotice';
import { GrowthPath } from '../components/GrowthPath';
import { SectionHeading } from '../components/SectionHeading';

const ENV_CATEGORIES = [
  {
    icon: Trees,
    title: 'Tree Planting',
    description: 'Present collaborative planting and ongoing watering concepts suited to local conditions.',
  },
  {
    icon: Recycle,
    title: 'Waste Segregation Awareness',
    description: 'Explain practical awareness around responsible dry, wet and recyclable waste separation.',
  },
  {
    icon: Leaf,
    title: 'Community Cleanliness',
    description: 'Showcase organised participation in respectful local cleanliness activities.',
  },
  {
    icon: Droplets,
    title: 'Water Conservation Awareness',
    description: 'Present educational conversations about mindful household water stewardship.',
  },
  {
    icon: Sprout,
    title: 'Environmental Education',
    description: 'Explore neighbourhood learning circles focused on everyday ecological care.',
  },
  {
    icon: Leaf,
    title: 'Sustainable Community Practices',
    description: 'Present practical awareness around reducing single-use waste and sharing resources.',
  },
];

export function Environment() {
  return (
    <section
      id="environment"
      aria-labelledby="environment-heading"
      className="section-pad bg-[#103832] text-[#F7F3E8] relative overflow-hidden"
    >
      <div className="hidden lg:block absolute -right-10 bottom-6 w-80 pointer-events-none opacity-65">
        <GrowthPath tone="dark" />
      </div>

      <div className="container-editorial relative z-10 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5" data-aos="fade-up">
            <SectionHeading
              headingId="environment-heading"
              theme="dark"
              eyebrow="Environmental Sustainability • LEO Green Tomorrow"
              title="Care for the Community. Care for the Planet."
              description="A demonstration initiative encouraging environmentally responsible community participation and practical awareness."
            />

            <div className="grid grid-cols-2 gap-3.5 pt-2">
              <div className="rounded-[14px] bg-white/8 border border-white/15 p-4">
                <p className="font-display text-[30px] font-semibold text-[#E6B348] tabular-nums">
                  600
                </p>
                <p className="text-[13px] text-[#B9D5CE] mt-1">Sample saplings planted</p>
              </div>
              <div className="rounded-[14px] bg-white/8 border border-white/15 p-4">
                <p className="font-display text-[30px] font-semibold text-[#E6B348] tabular-nums">
                  6
                </p>
                <p className="text-[13px] text-[#B9D5CE] mt-1">Fictional cleanliness activities</p>
              </div>
              <div className="rounded-[14px] bg-white/8 border border-white/15 p-4">
                <p className="font-display text-[30px] font-semibold text-[#E6B348] tabular-nums">
                  12
                </p>
                <p className="text-[13px] text-[#B9D5CE] mt-1">Illustrative awareness sessions</p>
              </div>
              <div className="rounded-[14px] bg-white/8 border border-white/15 p-4">
                <p className="font-display text-[30px] font-semibold text-[#E6B348] tabular-nums">
                  150
                </p>
                <p className="text-[13px] text-[#B9D5CE] mt-1">Fictional volunteer participations</p>
              </div>
            </div>

            <DemoNotice
              text="Fictional demonstration figures only. Planting activity alone does not establish long-term environmental restoration, tree survival rates or verified carbon reductions."
              variant="dark"
            />
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4" data-aos="fade-up" data-aos-delay="120">
            <div className="photo-zoom-wrap h-72 sm:h-96 border border-white/15">
              <img
                src={MEDIA.storyEnvironment}
                alt="Community members planting a native sapling in green woodland soil"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="photo-zoom-wrap h-72 sm:h-96 border border-white/15">
              <img
                src={MEDIA.saplingCare}
                alt="Young native sapling growing cleanly amidst natural ground cover"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" data-aos="fade-up">
          {ENV_CATEGORIES.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-[16px] bg-white/6 border border-white/15 p-5"
              >
                <IconComponent className="w-5 h-5 text-[#E6B348] mb-3" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="font-display text-[19px] font-medium text-[#F7F3E8]">
                  {item.title}
                </h3>
                <p className="text-[14px] text-[#B9D5CE] mt-1.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div>
          <Button href="#campaigns" variant="gold">
            Explore Environmental Initiatives
          </Button>
        </div>
      </div>
    </section>
  );
}
