import { ArrowRight } from 'lucide-react';

export function CommunityStory({ story, onReadMore, index = 0 }) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={Math.min(index * 80, 240)}
      className="group rounded-[18px] bg-white border border-[#D8DED2] overflow-hidden shadow-xs flex flex-col justify-between"
    >
      <div>
        <div className="photo-zoom-wrap rounded-none h-56">
          <img
            src={story.image}
            alt={story.imageAlt}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#9B6719]">
              {story.theme}
            </span>
            <span className="text-[11.5px] font-medium text-[#606B63] bg-[#F7F3E8] px-2.5 py-0.5 rounded-full border border-[#D8DED2]">
              Fictional Story
            </span>
          </div>
          <h3 className="font-display text-[22px] font-semibold text-[#26332D]">
            {story.title}
          </h3>
          <p className="text-[15px] text-[#606B63] leading-relaxed mt-2.5">
            {story.summary}
          </p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-[#D8DED2]/70 flex items-center justify-between gap-3">
        <span className="text-[12px] text-[#606B63]">
          Illustrative demonstration narrative
        </span>
        <button
          type="button"
          onClick={() => onReadMore(story)}
          className="focus-ring inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 rounded-[8px] text-[14px] font-semibold text-[#125652] hover:bg-[#E4EDE3] transition-colors cursor-pointer shrink-0"
        >
          <span>Read Story</span>
          <ArrowRight className="btn-arrow-icon w-4 h-4" strokeWidth={1.85} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
