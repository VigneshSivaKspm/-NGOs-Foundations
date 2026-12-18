import { ArrowRight } from 'lucide-react';

const VARIANT_CLASSES = {
  primary:
    'btn-primary bg-[#125652] hover:bg-[#1D6A61] text-white shadow-xs hover:shadow-md border border-transparent',
  gold:
    'btn-primary bg-[#E6B348] hover:bg-[#efbe57] text-[#103832] shadow-xs hover:shadow-md border border-transparent font-semibold',
  secondary:
    'btn-secondary bg-transparent border border-[#125652] text-[#125652] hover:bg-[#125652]/8',
  'secondary-light':
    'btn-secondary bg-transparent border border-[#B9D5CE]/70 text-[#F7F3E8] hover:bg-white/10',
  subtle:
    'btn-secondary bg-[#E4EDE3] hover:bg-[#d5e3d3] text-[#125652] border border-[#D8DED2]',
};

export function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  type = 'button',
  showArrow = true,
  className = '',
  disabled = false,
  ...props
}) {
  const baseClasses =
    'group focus-ring inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded-[10px] font-body text-[15px] font-semibold transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';
  const variantClasses = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary;
  const combined = `${baseClasses} ${variantClasses} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="btn-arrow-icon w-4 h-4 shrink-0"
          strokeWidth={1.85}
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={combined} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combined}
      {...props}
    >
      {content}
    </button>
  );
}
