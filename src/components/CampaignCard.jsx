import { ArrowUpRight } from 'lucide-react';

export function CampaignCard({ campaign, featured = false, onOpenDetails }) {
  return (
    <article
      className={`group rounded-[18px] bg-white border border-[#D8DED2] overflow-hidden shadow-xs flex flex-col ${
        featured ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
      }`}
    >
      <div
        className={`photo-zoom-wrap rounded-none ${
          featured ? 'lg:col-span-6 h-64 lg:h-full' : 'h-56'
        }`}
      >
        <img
          src={campaign.image}
          alt={campaign.imageAlt}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>

      <div
        className={`p-6 flex flex-col justify-between gap-4 ${
          featured ? 'lg:col-span-6 lg:p-8' : ''
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="inline-flex items-center rounded-full bg-[#E4EDE3] px-3 py-1 text-[12px] font-semibold text-[#125652]">
              {campaign.category}
            </span>
            <span className="text-[12px] font-medium text-[#606B63]">
              Illustrative Concept
            </span>
          </div>
          <h3 className="font-display text-[22px] sm:text-[24px] font-semibold text-[#26332D]">
            {campaign.title}
          </h3>
          <p className="text-[15px] text-[#606B63] leading-relaxed mt-2.5">
            {campaign.concept}
          </p>
        </div>

        <div className="pt-3 border-t border-[#D8DED2]/80 flex items-center justify-between gap-3">
          <span className="text-[13px] font-medium text-[#9B6719]">
            {campaign.illustrativeOutput}
          </span>
          <button
            type="button"
            onClick={() => onOpenDetails(campaign)}
            className="focus-ring inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 rounded-[8px] text-[14px] font-semibold text-[#125652] hover:bg-[#E4EDE3] transition-colors cursor-pointer shrink-0"
          >
            <span>View Concept</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.85} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
