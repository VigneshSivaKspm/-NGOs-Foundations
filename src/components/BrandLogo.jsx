import { BRAND_CONFIG } from '../config/brand';

/**
 * Displays the official unchanged LEO Foundation logo alongside the organisation name.
 * Never alters, crops, or recolours the official logo.
 */
export function BrandLogo({ variant = 'light', size = 'desktop', className = '' }) {
  const isDarkSurface = variant === 'dark';
  const heightClass =
    size === 'mobile'
      ? 'h-[36px] sm:h-[40px]'
      : 'h-[44px] lg:h-[48px]';

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <span
        className={`inline-flex items-center justify-center rounded-[10px] shrink-0 ${
          isDarkSurface ? 'bg-[#F7F3E8] px-2 py-1 shadow-xs' : ''
        }`}
      >
        <img
          src={BRAND_CONFIG.localLogoAsset}
          alt="LEO Foundation official logo"
          className={`${heightClass} w-auto object-contain`}
          decoding="async"
        />
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={`font-display font-semibold tracking-tight ${
            size === 'mobile' ? 'text-[17px]' : 'text-[19px] sm:text-[21px]'
          } ${isDarkSurface ? 'text-[#F7F3E8]' : 'text-[#125652]'}`}
        >
          {BRAND_CONFIG.organisationName}
        </span>
        <span
          className={`text-[11px] font-medium tracking-wide ${
            isDarkSurface ? 'text-[#B9D5CE]' : 'text-[#606B63]'
          }`}
        >
          {BRAND_CONFIG.tagline}
        </span>
      </span>
    </span>
  );
}
