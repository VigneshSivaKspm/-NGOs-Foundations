import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

/**
 * Accessible modal dialog with Escape-to-close, body scroll locking,
 * initial focus placement and focus restoration on close.
 */
export function AccessibleModal({
  isOpen,
  onClose,
  title,
  eyebrow,
  children,
  maxWidth = 'max-w-2xl',
}) {
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 10);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#103832]/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
      onClick={onClose}
    >
      <div
        className={`relative w-full ${maxWidth} max-h-[90vh] overflow-y-auto rounded-[20px] bg-[#F7F3E8] text-[#26332D] border border-[#D8DED2] shadow-2xl p-6 sm:p-8`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#D8DED2]">
          <div>
            {eyebrow && (
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#9B6719] mb-1">
                {eyebrow}
              </p>
            )}
            <h3 id="modal-heading" className="type-programme-heading text-[#26332D]">
              {title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="focus-ring inline-flex items-center justify-center w-11 h-11 rounded-[10px] border border-[#D8DED2] bg-white text-[#26332D] hover:bg-[#E4EDE3] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}
