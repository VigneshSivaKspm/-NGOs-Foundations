import { BRAND_CONFIG } from '../config/brand';

export function DeveloperCredit({ className = '' }) {
  const { prefix, name, url } = BRAND_CONFIG.developerAttribution;

  return (
    <div className={`w-full border-t border-white/15 pt-5 mt-6 ${className}`}>
      <p className="text-center text-[13px] sm:text-[14px] leading-relaxed whitespace-nowrap">
        <span className="text-[#D8DED2] font-medium">{prefix} </span>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="legendary-one-text font-semibold tracking-wide hover:opacity-90 focus-visible:outline-2 focus-visible:outline-[#E6B348] focus-visible:outline-offset-4 rounded-xs transition-opacity"
        >
          {name}
        </a>
      </p>
    </div>
  );
}
