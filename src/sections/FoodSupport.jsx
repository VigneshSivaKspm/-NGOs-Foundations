import { Utensils } from 'lucide-react';
import { MEDIA } from '../data/mediaRegistry';
import { Button } from '../components/Button';
import { DemoNotice } from '../components/DemoNotice';
import { SectionHeading } from '../components/SectionHeading';

const FOOD_ACTIVITIES = [
  {
    title: 'Community Meal Concepts',
    detail: 'Present organised meals in respectful, welcoming community environments.',
  },
  {
    title: 'Food Resource Support',
    detail: 'Showcase essential dry food kit preparation and dignified distribution concepts.',
  },
  {
    title: 'Community Kitchen Participation',
    detail: 'Present collaborative ingredient prep, kitchen hygiene and volunteer coordination.',
  },
  {
    title: 'Food Waste Awareness',
    detail: 'Explore mindful portion planning and responsible food resource management.',
  },
  {
    title: 'General Nutrition Awareness',
    detail: 'Present educational activities sharing reliable, balanced food awareness information.',
  },
];

export function FoodSupport() {
  return (
    <section
      id="food-support"
      aria-labelledby="food-support-heading"
      className="section-pad bg-[#EAD8C8]/45 border-b border-[#D8DED2]"
    >
      <div className="container-editorial space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5" data-aos="fade-up">
            <SectionHeading
              headingId="food-support-heading"
              eyebrow="Food Security & Nutrition Support • LEO Community Table"
              title="A Shared Meal. A Stronger Community."
              description="A demonstration initiative representing organised community meal activities, essential food resource support and responsible participation."
            />

            <div className="space-y-3 pt-2">
              {FOOD_ACTIVITIES.map((act) => (
                <div
                  key={act.title}
                  className="rounded-[14px] bg-white border border-[#D8DED2] px-5 py-3.5 flex items-start gap-3"
                >
                  <Utensils className="w-4 h-4 text-[#AC4635] shrink-0 mt-1" strokeWidth={1.85} aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-[17px] font-semibold text-[#26332D]">
                      {act.title}
                    </h3>
                    <p className="text-[14px] text-[#606B63] mt-0.5">{act.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4" data-aos="fade-up" data-aos-delay="120">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-7 photo-zoom-wrap h-64 sm:h-80 border border-[#D8DED2] shadow-sm">
                <img
                  src={MEDIA.middayMealAng}
                  alt="Warm Indian community meal served respectfully on traditional green banana leaves"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-5 photo-zoom-wrap h-64 sm:h-80 border border-[#D8DED2] shadow-sm">
                <img
                  src={MEDIA.preparingMeal}
                  alt="Community volunteers seated together in daylight preparing fresh food ingredients"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-[14px] bg-white border border-[#D8DED2] p-4">
                <p className="font-display text-[28px] font-semibold text-[#125652] tabular-nums">
                  2,400
                </p>
                <p className="text-[13px] text-[#606B63] mt-1">Sample meals distributed</p>
              </div>
              <div className="rounded-[14px] bg-white border border-[#D8DED2] p-4">
                <p className="font-display text-[28px] font-semibold text-[#125652] tabular-nums">
                  180
                </p>
                <p className="text-[13px] text-[#606B63] mt-1">Fictional household food kits</p>
              </div>
              <div className="rounded-[14px] bg-white border border-[#D8DED2] p-4">
                <p className="font-display text-[28px] font-semibold text-[#125652] tabular-nums">
                  12
                </p>
                <p className="text-[13px] text-[#606B63] mt-1">Illustrative meal activities</p>
              </div>
            </div>

            <DemoNotice
              text="All meal and kit figures are fictional demonstration examples. No prescriptive medical nutrition advice or outcome guarantees are made."
              variant="warm"
            />

            <div>
              <Button href="#campaigns" variant="primary">
                Explore Food Support Initiatives
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
