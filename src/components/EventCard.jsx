import { Clock } from 'lucide-react';

export function EventCard({ event, onViewConcept, index = 0 }) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={Math.min((index % 3) * 80, 160)}
      className="group rounded-[18px] bg-white border border-[#D8DED2] overflow-hidden shadow-xs flex flex-col justify-between"
    >
      <div>
        <div className="photo-zoom-wrap rounded-none h-52">
          <img
            src={event.image}
            alt={event.imageAlt}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="inline-block rounded-full bg-[#E4EDE3] px-3 py-1 text-[11.5px] font-semibold text-[#125652]">
              {event.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#9B6719]">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{event.duration} (Illustrative)</span>
            </span>
          </div>
          <h3 className="font-display text-[21px] font-semibold text-[#26332D]">
            {event.title}
          </h3>
          <p className="text-[14.5px] text-[#606B63] leading-relaxed mt-2">
            {event.purpose}
          </p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-[#D8DED2]/70 flex items-center justify-between gap-3">
        <span className="text-[12px] text-[#606B63]">Unscheduled Concept</span>
        <button
          type="button"
          onClick={() => onViewConcept(event)}
          className="focus-ring min-h-[44px] px-3.5 py-2 rounded-[8px] bg-[#F7F3E8] hover:bg-[#E4EDE3] text-[13.5px] font-semibold text-[#125652] border border-[#D8DED2] transition-colors cursor-pointer"
        >
          View Event Concept
        </button>
      </div>
    </article>
  );
}
