import { useState } from 'react';
import { Expand } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { GALLERY_ITEMS } from '../data/gallery';
import { DemoNotice } from '../components/DemoNotice';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { SectionHeading } from '../components/SectionHeading';

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="section-pad bg-white border-b border-[#D8DED2]"
    >
      <div className="container-editorial space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6" data-aos="fade-up">
          <SectionHeading
            headingId="gallery-heading"
            eyebrow="Documentary Photography Gallery"
            title="Moments of Connection. Images of Possibility."
            description="Twelve open-licensed documentary scenes reflecting community education, shared meals, environmental stewardship and inclusive spaces."
          />
          <DemoNotice
            text={BRAND_CONFIG.demonstrationNotices.gallery}
            variant="warm"
            className="shrink-0"
          />
        </div>

        {/* Asymmetric 12-photo editorial layout */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[230px]"
          data-aos="zoom-in"
          data-aos-duration="750"
        >
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Open photograph: ${item.title}`}
              className={`group focus-ring relative overflow-hidden rounded-[18px] border border-[#D8DED2] text-left cursor-pointer ${item.span}`}
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#103832]/85 via-[#103832]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#E6B348]">
                    {item.category}
                  </span>
                  <p className="font-display text-[16px] sm:text-[17px] font-medium text-[#F7F3E8] leading-snug">
                    {item.title}
                  </p>
                </div>
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-[8px] bg-white/15 text-white shrink-0">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </section>
  );
}
