const STAGES = [
  {
    number: '01',
    title: 'Listen',
    description: 'Understand community perspectives, existing strengths and locally identified priorities.',
  },
  {
    number: '02',
    title: 'Understand',
    description: 'Explore relevant needs, available resources and practical contextual considerations.',
  },
  {
    number: '03',
    title: 'Collaborate',
    description: 'Develop programme concepts together with appropriate community participants and local organisations.',
  },
  {
    number: '04',
    title: 'Plan',
    description: 'Define programme activities, safeguarding responsibilities, resources and intended outputs.',
  },
  {
    number: '05',
    title: 'Participate',
    description: 'Encourage meaningful community involvement alongside oriented and supervised volunteer action.',
  },
  {
    number: '06',
    title: 'Review',
    description: 'Assess programme activities, community feedback and illustrative output records transparently.',
  },
  {
    number: '07',
    title: 'Improve',
    description: 'Explore thoughtful adjustments, shared reflections and ongoing learning opportunities.',
  },
];

export function ProcessTimeline() {
  return (
    <div className="relative">
      {/* Subtle organic pathway SVG line on desktop */}
      <svg
        viewBox="0 0 1200 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hidden lg:block w-full h-14 mb-4"
        aria-hidden="true"
      >
        <path
          d="M40 60 C 200 18, 340 102, 520 56 C 700 10, 880 102, 1160 54"
          stroke="#125652"
          strokeOpacity="0.28"
          strokeWidth="2"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />
      </svg>

      <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4 lg:gap-3">
        {STAGES.map((stage, index) => (
          <li
            key={stage.number}
            data-aos="fade-up"
            data-aos-delay={Math.min(index * 60, 320)}
            className="relative flex flex-col justify-between rounded-[16px] bg-white border border-[#D8DED2] p-5 shadow-xs"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#E4EDE3] text-[#125652] font-display font-semibold text-[14px]">
                  {stage.number}
                </span>
                <span
                  className="w-2.5 h-2.5 rounded-full bg-[#E6B348]"
                  aria-hidden="true"
                />
              </div>
              <h3 className="font-display text-[20px] font-semibold text-[#26332D] mb-2">
                {stage.title}
              </h3>
              <p className="text-[14px] leading-relaxed text-[#606B63]">
                {stage.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
