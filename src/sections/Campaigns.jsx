import { useMemo, useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';
import { CAMPAIGNS, CAMPAIGN_CATEGORIES } from '../data/campaigns';
import { CampaignCard } from '../components/CampaignCard';
import { CampaignDetails } from '../components/CampaignDetails';
import { CampaignFilter } from '../components/CampaignFilter';
import { DemoNotice } from '../components/DemoNotice';
import { SectionHeading } from '../components/SectionHeading';

export function Campaigns() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedCampaign, setSelectedCampaign] = useState(null);

  const filteredCampaigns = useMemo(() => {
    if (activeCategory === 'All') return CAMPAIGNS;
    return CAMPAIGNS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="campaigns"
      aria-labelledby="campaigns-heading"
      className="section-pad bg-white border-b border-[#D8DED2]"
    >
      <div className="container-editorial space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6" data-aos="fade-up">
          <SectionHeading
            headingId="campaigns-heading"
            eyebrow="Programme and Campaign Library"
            title="Purposeful Actions. Meaningful Initiatives."
            description="Explore illustrative social programme concepts across education, wellbeing, food support, empowerment, environment and inclusion."
          />
          <DemoNotice
            text={BRAND_CONFIG.demonstrationNotices.campaigns}
            variant="warm"
            className="shrink-0"
          />
        </div>

        <div data-aos="fade-up">
          <CampaignFilter
            categories={CAMPAIGN_CATEGORIES}
            activeCategory={activeCategory}
            onSelect={setActiveCategory}
          />
        </div>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-aos="fade-up">
          {filteredCampaigns.map((campaign, index) => (
            <CampaignCard
              key={campaign.id}
              campaign={campaign}
              featured={index === 0 && activeCategory === 'All'}
              onOpenDetails={setSelectedCampaign}
            />
          ))}
        </div>
      </div>

      <CampaignDetails
        campaign={selectedCampaign}
        onClose={() => setSelectedCampaign(null)}
      />
    </section>
  );
}
