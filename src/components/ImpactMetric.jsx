export function ImpactMetric({ metric, delay = 0 }) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={delay}
      className="rounded-[18px] bg-white border border-[#D8DED2] p-6 shadow-xs flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#9B6719]">
            {metric.category}
          </span>
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0"
            style={{ backgroundColor: metric.color }}
            aria-hidden="true"
          />
        </div>
        <p className="type-impact-stat text-[#125652]">{metric.value}</p>
        <p className="text-[13px] font-medium text-[#9B6719] mt-1">{metric.unit}</p>
        <h3 className="font-display text-[19px] font-semibold text-[#26332D] mt-3">
          {metric.label}
        </h3>
      </div>
      <p className="text-[13.5px] text-[#606B63] leading-relaxed mt-3 pt-3 border-t border-[#D8DED2]/80">
        {metric.definition}
      </p>
    </article>
  );
}
