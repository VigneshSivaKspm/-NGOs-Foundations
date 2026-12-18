import { useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';
import { COMMUNITY_STORIES } from '../data/communityStories';
import { AccessibleModal } from '../components/AccessibleModal';
import { Button } from '../components/Button';
import { CommunityStory } from '../components/CommunityStory';
import { DemoNotice } from '../components/DemoNotice';
import { SectionHeading } from '../components/SectionHeading';

export function CommunityStories() {
  const [activeStory, setActiveStory] = useState(null);

  return (
    <section
      id="stories"
      aria-labelledby="stories-heading"
      className="section-pad bg-[#EAD8C8]/40 border-b border-[#D8DED2]"
    >
      <div className="container-editorial space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6" data-aos="fade-up">
          <SectionHeading
            headingId="stories-heading"
            eyebrow="Community Stories"
            title="Change Is Best Understood Through People."
            description="Illustrative narratives highlighting community participation, shared strengths and respectful collaboration—never sensationalised or presented as real personal histories."
          />
          <DemoNotice
            text={BRAND_CONFIG.demonstrationNotices.stories}
            variant="warm"
            className="shrink-0"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {COMMUNITY_STORIES.map((story, idx) => (
            <CommunityStory
              key={story.id}
              story={story}
              index={idx}
              onReadMore={setActiveStory}
            />
          ))}
        </div>

        <div className="flex justify-start">
          <Button href="#gallery" variant="secondary">
            Explore Community Stories
          </Button>
        </div>
      </div>

      <AccessibleModal
        isOpen={Boolean(activeStory)}
        onClose={() => setActiveStory(null)}
        eyebrow={activeStory?.theme || 'Community Story'}
        title={activeStory?.title || ''}
      >
        {activeStory && (
          <div className="space-y-4">
            <DemoNotice text={BRAND_CONFIG.demonstrationNotices.stories} variant="warm" />
            <div className="overflow-hidden rounded-[14px] border border-[#D8DED2] h-56 sm:h-64">
              <img
                src={activeStory.image}
                alt={activeStory.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-3">
              {activeStory.fullNarrative.map((para, i) => (
                <p key={i} className="type-body text-[#26332D]">
                  {para}
                </p>
              ))}
            </div>
            <div className="flex justify-end pt-2">
              <Button onClick={() => setActiveStory(null)} variant="primary" showArrow={false}>
                Close Story
              </Button>
            </div>
          </div>
        )}
      </AccessibleModal>
    </section>
  );
}
