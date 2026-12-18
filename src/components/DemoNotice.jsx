import { Info } from 'lucide-react';

export function DemoNotice({ text, variant = 'light', className = '' }) {
  const styles =
    variant === 'dark'
      ? 'bg-white/10 border-[#B9D5CE]/30 text-[#B9D5CE]'
      : variant === 'warm'
      ? 'bg-[#FFF0C8]/85 border-[#E6B348]/50 text-[#26332D]'
      : 'bg-[#E4EDE3]/70 border-[#D8DED2] text-[#606B63]';

  return (
    <p
      role="note"
      className={`inline-flex items-start sm:items-center gap-2 rounded-[10px] border px-3.5 py-2 text-[13px] leading-snug font-medium ${styles} ${className}`}
    >
      <Info
        className={`w-4 h-4 shrink-0 mt-0.5 sm:mt-0 ${
          variant === 'dark' ? 'text-[#E6B348]' : 'text-[#125652]'
        }`}
        strokeWidth={1.8}
        aria-hidden="true"
      />
      <span>{text}</span>
    </p>
  );
}
