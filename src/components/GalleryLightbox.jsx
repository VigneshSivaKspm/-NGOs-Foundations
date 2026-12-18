import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export function GalleryLightbox({ items, activeIndex, onClose, onNavigate }) {
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const current = isOpen ? items[activeIndex] : null;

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
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNavigate((activeIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onNavigate((activeIndex - 1 + items.length) % items.length);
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
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  if (!isOpen || !current) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#103832]/90 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Documentary photography lightbox"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl rounded-[20px] bg-[#103832] border border-white/15 p-4 sm:p-6 text-[#F7F3E8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/15">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#E6B348]">
              {current.category} • {activeIndex + 1} of {items.length}
            </p>
            <h3 className="font-display text-[19px] sm:text-[22px] font-medium text-[#F7F3E8]">
              {current.title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="focus-ring inline-flex items-center justify-center w-11 h-11 rounded-[10px] bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.9} aria-hidden="true" />
          </button>
        </div>

        <div className="relative my-4 flex items-center justify-center bg-black/25 rounded-[14px] overflow-hidden max-h-[65vh]">
          <img
            src={current.image}
            alt={current.alt}
            className="max-h-[62vh] w-auto max-w-full object-contain"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="max-w-2xl">
            <p className="text-[14px] text-[#B9D5CE]">{current.caption}</p>
            <p className="text-[12px] text-[#B9D5CE]/80 mt-0.5">
              Illustrative community and programme photography (open-licensed documentary archive).
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
              aria-label="Previous photograph"
              className="focus-ring inline-flex items-center justify-center w-11 h-11 rounded-[10px] bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate((activeIndex + 1) % items.length)}
              aria-label="Next photograph"
              className="focus-ring inline-flex items-center justify-center w-11 h-11 rounded-[10px] bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
