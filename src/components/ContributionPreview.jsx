import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import {
  CONTRIBUTION_AMOUNTS,
  CONTRIBUTION_CATEGORIES,
  CONTRIBUTION_SUMMARIES,
} from '../data/contributionExamples';
import { AccessibleModal } from './AccessibleModal';
import { Button } from './Button';
import { DemoNotice } from './DemoNotice';

export function ContributionPreview() {
  const [selectedCategoryId, setSelectedCategoryId] = useState(CONTRIBUTION_CATEGORIES[0].id);
  const [selectedAmount, setSelectedAmount] = useState(CONTRIBUTION_AMOUNTS[2].value);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const selectedCategory =
    CONTRIBUTION_CATEGORIES.find((cat) => cat.id === selectedCategoryId) ||
    CONTRIBUTION_CATEGORIES[0];
  const summary = CONTRIBUTION_SUMMARIES[selectedCategory.id];
  const formattedAmount =
    CONTRIBUTION_AMOUNTS.find((amt) => amt.value === selectedAmount)?.label || `₹${selectedAmount}`;

  return (
    <div className="rounded-[20px] bg-white border border-[#D8DED2] p-6 sm:p-9 shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Category & Amount Selectors */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#9B6719] mb-3">
              1. Select an Illustrative Participation Category
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Contribution demonstration categories">
              {CONTRIBUTION_CATEGORIES.map((category) => {
                const active = category.id === selectedCategoryId;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSelectedCategoryId(category.id)}
                    className={`focus-ring text-left rounded-[12px] border p-4 transition-all cursor-pointer ${
                      active
                        ? 'bg-[#125652] text-white border-[#125652] shadow-xs'
                        : 'bg-[#F7F3E8]/60 text-[#26332D] border-[#D8DED2] hover:bg-[#E4EDE3]/60'
                    }`}
                  >
                    <span className="block font-display text-[17px] font-semibold">
                      {category.title}
                    </span>
                    <span
                      className={`block text-[13px] mt-1 leading-snug ${
                        active ? 'text-[#B9D5CE]' : 'text-[#606B63]'
                      }`}
                    >
                      {category.description}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#9B6719] mb-3">
              2. Choose an Illustrative Demonstration Value
            </p>
            <div className="flex flex-wrap gap-2.5" role="radiogroup" aria-label="Illustrative contribution amounts">
              {CONTRIBUTION_AMOUNTS.map((amt) => {
                const active = amt.value === selectedAmount;
                return (
                  <button
                    key={amt.value}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSelectedAmount(amt.value)}
                    className={`focus-ring min-h-[46px] px-5 py-2.5 rounded-[10px] border text-[15px] font-semibold tabular-nums transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#E6B348] text-[#103832] border-[#9B6719]'
                        : 'bg-[#F7F3E8] text-[#26332D] border-[#D8DED2] hover:bg-[#E4EDE3]'
                    }`}
                  >
                    {amt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Purely Illustrative Preview Panel */}
        <div className="lg:col-span-5 rounded-[16px] bg-[#F7F3E8] border border-[#D8DED2] p-6 space-y-4">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#D8DED2]">
            <span className="text-[12px] font-semibold uppercase tracking-wider text-[#125652]">
              Illustrative Preview Summary
            </span>
            <span className="rounded-full bg-[#FFF0C8] border border-[#E6B348]/60 px-2.5 py-0.5 text-[11.5px] font-semibold text-[#9B6719]">
              Demo Only
            </span>
          </div>

          <div>
            <p className="text-[13px] text-[#606B63]">Selected Focus Area</p>
            <p className="font-display text-[22px] font-semibold text-[#26332D]">
              {selectedCategory.title}
            </p>
          </div>

          <div>
            <p className="text-[13px] text-[#606B63]">Illustrative Value</p>
            <p className="font-display text-[32px] font-semibold text-[#125652] tabular-nums">
              {formattedAmount}
            </p>
          </div>

          <div className="rounded-[12px] bg-white border border-[#D8DED2] p-4">
            <p className="text-[12.5px] font-semibold text-[#26332D] mb-1">
              {summary.context}
            </p>
            <p className="text-[13.5px] leading-relaxed text-[#606B63]">
              {summary.exampleUse}
            </p>
          </div>

          <Button
            onClick={() => setIsModalOpen(true)}
            variant="primary"
            className="w-full justify-center"
          >
            View Contribution Preview
          </Button>

          <p className="flex items-start gap-2 text-[12.5px] text-[#606B63] leading-snug">
            <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-[#125652]" aria-hidden="true" />
            <span>
              No payment gateway, UPI ID, QR code, receipt generation or tax exemption claim is active on this site.
            </span>
          </p>
        </div>
      </div>

      <div className="mt-6">
        <DemoNotice
          text={BRAND_CONFIG.demonstrationNotices.contribution}
          variant="warm"
          className="w-full"
        />
      </div>

      <AccessibleModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        eyebrow="Demonstration Interface Only"
        title="Contribution Preview Explanation"
      >
        <div className="space-y-4 text-[15px] text-[#26332D]">
          <DemoNotice text={BRAND_CONFIG.demonstrationNotices.contribution} variant="warm" />

          <div className="rounded-[14px] bg-white border border-[#D8DED2] p-5 space-y-2">
            <p className="text-[13px] font-semibold uppercase tracking-wider text-[#9B6719]">
              Selected Demonstration Concept
            </p>
            <p className="font-display text-[22px] font-semibold text-[#125652]">
              {selectedCategory.title} — {formattedAmount}
            </p>
            <p className="text-[#606B63] leading-relaxed">{summary.exampleUse}</p>
          </div>

          <div className="rounded-[14px] bg-[#E4EDE3]/60 border border-[#D8DED2] p-4 text-[13.5px] text-[#26332D] space-y-1.5">
            <p className="font-semibold">Before Real-World Deployment:</p>
            <p className="text-[#606B63]">
              An actual nonprofit foundation would need to verify legal registration, applicable fundraising approvals, tax-exemption status (such as 12A/80G where relevant) and secure compliant payment infrastructure before accepting real contributions.
            </p>
          </div>

          <div className="flex justify-end pt-2">
            <Button onClick={() => setIsModalOpen(false)} variant="primary" showArrow={false}>
              Close Preview
            </Button>
          </div>
        </div>
      </AccessibleModal>
    </div>
  );
}
