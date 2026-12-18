import { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { BrandLogo } from './BrandLogo';
import { Button } from './Button';

export function Header({ activeSection, onOpenMobileMenu }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#F7F3E8]/95 backdrop-blur-md border-[#D8DED2] shadow-[0_6px_24px_-10px_rgba(16,56,50,0.14)]'
          : 'bg-[#F7F3E8] border-[#D8DED2]/80'
      }`}
    >
      <div className="container-editorial h-[76px] lg:h-[84px] flex items-center justify-between gap-4">
        {/* Left: Official LEO Logo + LEO Foundation */}
        <a
          href="#home"
          className="focus-ring rounded-[10px] shrink-0"
          aria-label="LEO Foundation — Return to top"
        >
          <span className="hidden lg:inline-flex">
            <BrandLogo variant="light" size="desktop" />
          </span>
          <span className="inline-flex lg:hidden">
            <BrandLogo variant="light" size="mobile" />
          </span>
        </a>

        {/* Centre: Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {BRAND_CONFIG.navigationLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                data-active={isActive ? 'true' : 'false'}
                className={`nav-link-underline focus-ring rounded-xs py-1 text-[14.5px] font-medium transition-colors ${
                  isActive
                    ? 'text-[#125652] font-semibold'
                    : 'text-[#26332D] hover:text-[#125652]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Single Primary Participation CTA + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden lg:block">
            <Button href="#contact" variant="primary" className="px-5 py-2.5 text-[14.5px]">
              Be Part of the Change
            </Button>
          </div>

          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            aria-expanded="false"
            aria-controls="mobile-navigation-drawer"
            className="focus-ring lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[10px] border border-[#D8DED2] bg-white text-[#125652] hover:bg-[#E4EDE3] transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" strokeWidth={1.9} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
