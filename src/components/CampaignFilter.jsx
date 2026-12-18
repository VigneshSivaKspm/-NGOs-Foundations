export function CampaignFilter({ categories, activeCategory, onSelect }) {
  return (
    <div
      role="tablist"
      aria-label="Filter demonstration campaigns by programme category"
      className="flex flex-wrap gap-2.5"
    >
      {categories.map((category) => {
        const isSelected = category === activeCategory;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelect(category)}
            className={`focus-ring min-h-[44px] px-4 py-2 rounded-[10px] border text-[14px] font-semibold transition-colors cursor-pointer ${
              isSelected
                ? 'bg-[#125652] text-white border-[#125652]'
                : 'bg-white text-[#26332D] border-[#D8DED2] hover:bg-[#E4EDE3]'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
