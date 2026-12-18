/**
 * Signature Visual Motif: The Growth Path
 * Subtle branching lines, organic pathways and restrained leaf-inspired forms.
 */
export function GrowthPath({ variant = 'branch', tone = 'light', className = '' }) {
  const strokeColor =
    tone === 'dark' ? 'rgba(230, 179, 72, 0.36)' : 'rgba(18, 86, 82, 0.22)';
  const accentFill =
    tone === 'dark' ? 'rgba(185, 213, 206, 0.22)' : 'rgba(230, 179, 72, 0.35)';

  if (variant === 'divider') {
    return (
      <svg
        viewBox="0 0 640 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full max-w-[420px] h-auto ${className}`}
        aria-hidden="true"
      >
        <path
          d="M12 34C130 34 190 14 320 28C450 42 520 18 628 24"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M270 24C284 12 302 10 314 18C304 28 286 30 270 24Z"
          fill={accentFill}
        />
        <circle cx="320" cy="28" r="4" fill={strokeColor} />
        <path
          d="M372 30C386 19 404 19 416 27C403 36 386 37 372 30Z"
          fill={accentFill}
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 320 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M28 220C54 176 98 148 156 122C212 97 254 62 288 18"
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M106 152C116 112 140 84 176 68"
        stroke={strokeColor}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeDasharray="4 6"
      />
      <path
        d="M158 121C194 126 226 118 256 96"
        stroke={strokeColor}
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M178 66C188 46 210 38 228 46C220 66 198 74 178 66Z"
        fill={accentFill}
      />
      <path
        d="M254 96C272 80 294 78 308 90C294 106 272 108 254 96Z"
        fill={accentFill}
      />
      <circle cx="106" cy="152" r="4.5" fill={strokeColor} />
      <circle cx="158" cy="121" r="4.5" fill={strokeColor} />
      <circle cx="288" cy="18" r="5" fill={accentFill} />
    </svg>
  );
}
