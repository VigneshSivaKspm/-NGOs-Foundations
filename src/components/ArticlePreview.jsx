import { ArrowRight } from 'lucide-react';

export function ArticlePreview({ article, onSelect, index = 0 }) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={Math.min((index % 4) * 70, 210)}
      className="group rounded-[16px] bg-white border border-[#D8DED2] p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-block rounded-full bg-[#E4EDE3] px-3 py-1 text-[11.5px] font-semibold text-[#125652]">
            {article.category}
          </span>
          <span className="text-[12px] text-[#606B63]">{article.readTime}</span>
        </div>
        <h3 className="font-display text-[20px] font-semibold text-[#26332D] group-hover:text-[#125652] transition-colors">
          {article.title}
        </h3>
        <p className="text-[14.5px] text-[#606B63] leading-relaxed mt-2.5">
          {article.summary}
        </p>
      </div>

      <div className="pt-4 mt-4 border-t border-[#D8DED2]/70">
        <button
          type="button"
          onClick={() => onSelect(article)}
          className="focus-ring inline-flex items-center gap-1.5 min-h-[44px] text-[14px] font-semibold text-[#125652] hover:text-[#1D6A61] cursor-pointer"
        >
          <span>Read Editorial Note</span>
          <ArrowRight className="btn-arrow-icon w-4 h-4" strokeWidth={1.85} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
