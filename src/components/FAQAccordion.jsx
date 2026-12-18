import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function FAQAccordion({ items }) {
  const [openId, setOpenId] = useState(items[0]?.id ?? null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="divide-y divide-[#D8DED2] border-y border-[#D8DED2]">
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        const buttonId = `faq-btn-${item.id}`;
        const panelId = `faq-panel-${item.id}`;

        return (
          <div key={item.id} className="py-1">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="focus-ring w-full py-5 px-2 flex items-center justify-between gap-4 text-left cursor-pointer group"
              >
                <span className="flex items-baseline gap-3 sm:gap-4">
                  <span className="text-[13px] font-semibold text-[#9B6719] tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-[18px] sm:text-[20px] font-medium text-[#26332D] group-hover:text-[#125652] transition-colors">
                    {item.question}
                  </span>
                </span>
                <span
                  className={`inline-flex items-center justify-center w-9 h-9 rounded-[8px] border border-[#D8DED2] shrink-0 transition-all duration-200 ${
                    isOpen
                      ? 'bg-[#125652] text-white border-[#125652]'
                      : 'bg-white text-[#125652] group-hover:bg-[#E4EDE3]'
                  }`}
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              data-open={isOpen ? 'true' : 'false'}
              className="accordion-content"
            >
              <div className="accordion-inner">
                <p className="type-body text-[#606B63] pl-7 sm:pl-9 pr-4 pb-6">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
