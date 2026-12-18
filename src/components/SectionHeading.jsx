export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  className = '',
  headingId,
}) {
  const isDark = theme === 'dark';
  const alignClasses =
    align === 'center' ? 'text-center mx-auto max-w-3xl' : 'text-left max-w-3xl';

  return (
    <div className={`${alignClasses} ${className}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[0.14em] mb-3.5 ${
            isDark ? 'text-[#E6B348]' : 'text-[#9B6719]'
          }`}
        >
          <span
            className={`inline-block w-6 h-[1.5px] ${
              isDark ? 'bg-[#E6B348]' : 'bg-[#9B6719]'
            }`}
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        id={headingId}
        className={`type-section-heading ${
          isDark ? 'text-[#F7F3E8]' : 'text-[#26332D]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`type-body mt-4 ${
            isDark ? 'text-[#B9D5CE]' : 'text-[#606B63]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
