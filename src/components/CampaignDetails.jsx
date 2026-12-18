import { BRAND_CONFIG } from '../config/brand';
import { AccessibleModal } from './AccessibleModal';
import { Button } from './Button';
import { DemoNotice } from './DemoNotice';

export function CampaignDetails({ campaign, onClose }) {
  return (
    <AccessibleModal
      isOpen={Boolean(campaign)}
      onClose={onClose}
      eyebrow={campaign?.category || 'Programme Concept'}
      title={campaign?.title || ''}
    >
      {campaign && (
        <div className="space-y-5">
          <DemoNotice text={BRAND_CONFIG.demonstrationNotices.campaigns} variant="warm" />

          <div className="overflow-hidden rounded-[16px] border border-[#D8DED2] h-56 sm:h-64">
            <img
              src={campaign.image}
              alt={campaign.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-2">
            <h4 className="font-display text-[18px] font-semibold text-[#26332D]">
              Programme Overview &amp; Purpose
            </h4>
            <p className="type-body text-[#606B63]">{campaign.concept}</p>
            <p className="text-[14.5px] text-[#26332D]">{campaign.purpose}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-[14px] bg-white border border-[#D8DED2] p-4">
              <p className="text-[12px] font-semibold uppercase tracking-wider text-[#9B6719] mb-2">
                Illustrative Activities
              </p>
              <ul className="space-y-1.5 text-[14px] text-[#26332D]">
                {campaign.activities.map((act) => (
                  <li key={act} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#125652] mt-2 shrink-0" aria-hidden="true" />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[14px] bg-[#E4EDE3]/60 border border-[#D8DED2] p-4 space-y-2">
              <p className="text-[12px] font-semibold uppercase tracking-wider text-[#125652]">
                Sample Outputs &amp; Participation
              </p>
              <p className="text-[14px] font-semibold text-[#26332D]">
                {campaign.illustrativeOutput}
              </p>
              <p className="text-[13.5px] text-[#606B63] leading-relaxed">
                {campaign.participationConcept}
              </p>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <Button onClick={onClose} variant="primary" showArrow={false}>
              Close Concept Panel
            </Button>
          </div>
        </div>
      )}
    </AccessibleModal>
  );
}
