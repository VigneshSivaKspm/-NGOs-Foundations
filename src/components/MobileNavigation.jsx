import { useEffect, useRef } from 'react';
import { Mail, MapPin, Phone, X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { BrandLogo } from './BrandLogo';
import { Button } from './Button';

export function MobileNavigation({ isOpen, onClose, activeSection }) {
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 15);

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
      id="mobile-navigation-drawer"
      className="fixed inset-0 z-50 lg:hidden flex justify-end bg-[#103832]/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[360px] h-full bg-[#F7F3E8] text-[#26332D] border-l border-[#D8DED2] shadow-2xl flex flex-col justify-between overflow-y-auto p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-center justify-between gap-3 pb-5 border-b border-[#D8DED2]">
            <BrandLogo variant="light" size="mobile" />
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="focus-ring inline-flex items-center justify-center w-11 h-11 rounded-[10px] border border-[#D8DED2] bg-white text-[#125652] hover:bg-[#E4EDE3] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.9} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation links" className="mt-6 flex flex-col gap-1.5">
            {BRAND_CONFIG.navigationLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={onClose}
                  className={`focus-ring rounded-[10px] px-4 py-3 text-[17px] font-display font-medium transition-colors min-h-[46px] flex items-center justify-between ${
                    isActive
                      ? 'bg-[#125652] text-white'
                      : 'text-[#26332D] hover:bg-[#E4EDE3]'
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isActive ? 'bg-[#E6B348]' : 'bg-transparent'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          <div className="mt-6 pt-5 border-t border-[#D8DED2]">
            <Button
              href="#contact"
              onClick={onClose}
              variant="primary"
              className="w-full justify-center"
            >
              Be Part of the Change
            </Button>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-[#D8DED2] space-y-2.5 text-[13px] text-[#606B63]">
          <p className="font-semibold text-[#125652] uppercase tracking-wider text-[11.5px]">
            Demonstration Contact Placeholders
          </p>
          <p className="flex items-start gap-2">
            <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#125652]" aria-hidden="true" />
            <span>{BRAND_CONFIG.contact.address}</span>
          </p>
          <p className="flex items-center gap-2">
            <Phone className="w-4 h-4 shrink-0 text-[#125652]" aria-hidden="true" />
            <span>{BRAND_CONFIG.contact.phone}</span>
          </p>
          <p className="flex items-center gap-2">
            <Mail className="w-4 h-4 shrink-0 text-[#125652]" aria-hidden="true" />
            <span>{BRAND_CONFIG.contact.email}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
