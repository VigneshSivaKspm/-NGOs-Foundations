import { useState } from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { BrandLogo } from '../components/BrandLogo';
import { Button } from '../components/Button';
import { DemoNotice } from '../components/DemoNotice';
import { SectionHeading } from '../components/SectionHeading';

const PARTICIPATION_CATEGORIES = [
  'Volunteer Interest',
  'Community Programme Information',
  'Education Initiatives',
  'Environmental Initiatives',
  'Corporate Collaboration',
  'Foundation Information',
  'Resource Contribution Information',
  'General Discussion',
];

const AREAS_OF_INTEREST = [
  'Education',
  'Healthcare Awareness',
  'Food Support',
  'Women Empowerment',
  'Skill Development',
  'Environment',
  'Elderly Welfare',
  'Accessibility',
  'Community Development',
];

export function Contact() {
  const [selectedCategory, setSelectedCategory] = useState(PARTICIPATION_CATEGORIES[0]);
  const [selectedArea, setSelectedArea] = useState(AREAS_OF_INTEREST[0]);
  const [showPreviewNote, setShowPreviewNote] = useState(false);

  const handleExploreSubmit = (e) => {
    e.preventDefault();
    setShowPreviewNote(true);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-pad bg-[#F7F3E8]"
    >
      <div className="container-editorial space-y-10">
        <div data-aos="fade-up">
          <SectionHeading
            headingId="contact-heading"
            eyebrow="Contact and Participation Presentation"
            title="Let's Begin With a Shared Purpose."
            description="A demonstration contact and participation overview illustrating how a community foundation presents office information and non-transactional participation options."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Organisation Information & Location Illustration */}
          <div
            className="lg:col-span-5 rounded-[20px] bg-white border border-[#D8DED2] p-6 sm:p-8 space-y-6 shadow-xs"
            data-aos="fade-up"
          >
            <BrandLogo variant="light" size="desktop" />

            <div className="space-y-3.5 pt-2 border-t border-[#D8DED2] text-[14.5px] text-[#26332D]">
              <p className="flex items-start gap-3">
                <MapPin className="w-4 h-4 shrink-0 mt-1 text-[#125652]" aria-hidden="true" />
                <span>
                  <span className="block font-semibold text-[#125652] text-[12px] uppercase tracking-wider">
                    Address Placeholder
                  </span>
                  {BRAND_CONFIG.contact.address}
                </span>
              </p>

              <p className="flex items-start gap-3">
                <Phone className="w-4 h-4 shrink-0 mt-1 text-[#125652]" aria-hidden="true" />
                <span>
                  <span className="block font-semibold text-[#125652] text-[12px] uppercase tracking-wider">
                    Phone Placeholder
                  </span>
                  {BRAND_CONFIG.contact.phone}
                </span>
              </p>

              <p className="flex items-start gap-3">
                <Mail className="w-4 h-4 shrink-0 mt-1 text-[#125652]" aria-hidden="true" />
                <span>
                  <span className="block font-semibold text-[#125652] text-[12px] uppercase tracking-wider">
                    Email Placeholder
                  </span>
                  {BRAND_CONFIG.contact.email}
                </span>
              </p>

              <p className="flex items-start gap-3">
                <Clock className="w-4 h-4 shrink-0 mt-1 text-[#125652]" aria-hidden="true" />
                <span>
                  <span className="block font-semibold text-[#125652] text-[12px] uppercase tracking-wider">
                    Office Hours (Illustrative)
                  </span>
                  {BRAND_CONFIG.contact.officeHours}
                  <br />
                  <span className="text-[#606B63] text-[13.5px]">
                    {BRAND_CONFIG.contact.closedNote}
                  </span>
                </span>
              </p>
            </div>

            {/* Custom Conceptual Community Location Illustration */}
            <div className="rounded-[16px] bg-[#E4EDE3]/65 border border-[#D8DED2] p-4">
              <svg
                viewBox="0 0 420 170"
                className="w-full h-auto"
                role="img"
                aria-label="Conceptual community office location placeholder illustration — no live map service connected"
              >
                <rect width="420" height="170" rx="12" fill="#F7F3E8" />
                <path
                  d="M0 110 C 90 90, 170 135, 270 102 C 340 80, 390 92, 420 84"
                  fill="none"
                  stroke="#B9D5CE"
                  strokeWidth="12"
                />
                <path
                  d="M40 36 L 175 88 L 325 46"
                  fill="none"
                  stroke="#125652"
                  strokeOpacity="0.25"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                />
                <circle cx="175" cy="88" r="22" fill="#E6B348" fillOpacity="0.3" />
                <circle cx="175" cy="88" r="10" fill="#125652" stroke="#FFFFFF" strokeWidth="3" />
                <text x="175" y="130" textAnchor="middle" fill="#26332D" fontSize="12" fontWeight="600">
                  Community Office Placeholder • Tamil Nadu
                </text>
              </svg>
              <p className="text-[12px] text-[#606B63] mt-2 text-center">
                Map placeholder — no live geolocation or real office address is used.
              </p>
            </div>
          </div>

          {/* Right Column: Demonstration Participation Form Preview */}
          <div
            className="lg:col-span-7 rounded-[20px] bg-white border border-[#D8DED2] p-6 sm:p-8 shadow-xs space-y-6"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#D8DED2]">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-wider text-[#9B6719]">
                  Presentation Preview Only
                </p>
                <h3 className="font-display text-[22px] font-semibold text-[#26332D]">
                  Demonstration participation form
                </h3>
              </div>
              <span className="rounded-full bg-[#FFF0C8] border border-[#E6B348]/60 px-3 py-1 text-[12px] font-semibold text-[#9B6719]">
                Read-only Personal Fields
              </span>
            </div>

            <DemoNotice
              text={BRAND_CONFIG.demonstrationNotices.contact}
              variant="warm"
              className="w-full"
            />

            <form onSubmit={handleExploreSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="demo-name" className="block text-[13px] font-semibold text-[#606B63] mb-1.5">
                    Full Name (Disabled in Demo)
                  </label>
                  <input
                    id="demo-name"
                    type="text"
                    readOnly
                    disabled
                    value="Illustrative Participant Name"
                    className="w-full min-h-[44px] rounded-[10px] border border-[#D8DED2] bg-[#F7F3E8]/80 px-3.5 py-2 text-[14.5px] text-[#606B63] cursor-not-allowed"
                  />
                </div>

                <div>
                  <label htmlFor="demo-email" className="block text-[13px] font-semibold text-[#606B63] mb-1.5">
                    Email Address (Disabled in Demo)
                  </label>
                  <input
                    id="demo-email"
                    type="email"
                    readOnly
                    disabled
                    value="participant@example.org"
                    className="w-full min-h-[44px] rounded-[10px] border border-[#D8DED2] bg-[#F7F3E8]/80 px-3.5 py-2 text-[14.5px] text-[#606B63] cursor-not-allowed"
                  />
                </div>

                <div>
                  <label htmlFor="demo-phone" className="block text-[13px] font-semibold text-[#606B63] mb-1.5">
                    Mobile Number (Disabled in Demo)
                  </label>
                  <input
                    id="demo-phone"
                    type="tel"
                    readOnly
                    disabled
                    value="+91 XXXXX XXXXX"
                    className="w-full min-h-[44px] rounded-[10px] border border-[#D8DED2] bg-[#F7F3E8]/80 px-3.5 py-2 text-[14.5px] text-[#606B63] cursor-not-allowed"
                  />
                </div>

                <div>
                  <label htmlFor="demo-org" className="block text-[13px] font-semibold text-[#606B63] mb-1.5">
                    Organisation Name, where applicable (Disabled)
                  </label>
                  <input
                    id="demo-org"
                    type="text"
                    readOnly
                    disabled
                    value="Sample Community Group"
                    className="w-full min-h-[44px] rounded-[10px] border border-[#D8DED2] bg-[#F7F3E8]/80 px-3.5 py-2 text-[14.5px] text-[#606B63] cursor-not-allowed"
                  />
                </div>
              </div>

              {/* Permitted Non-Personal Presentation-Level Selectors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label htmlFor="demo-category" className="block text-[13px] font-semibold text-[#125652] mb-1.5">
                    Participation Category
                  </label>
                  <select
                    id="demo-category"
                    value={selectedCategory}
                    onChange={(e) => {
                      setSelectedCategory(e.target.value);
                      setShowPreviewNote(true);
                    }}
                    className="focus-ring w-full min-h-[46px] rounded-[10px] border border-[#D8DED2] bg-white px-3.5 py-2 text-[14.5px] text-[#26332D] font-medium"
                  >
                    {PARTICIPATION_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="demo-interest" className="block text-[13px] font-semibold text-[#125652] mb-1.5">
                    Area of Interest
                  </label>
                  <select
                    id="demo-interest"
                    value={selectedArea}
                    onChange={(e) => {
                      setSelectedArea(e.target.value);
                      setShowPreviewNote(true);
                    }}
                    className="focus-ring w-full min-h-[46px] rounded-[10px] border border-[#D8DED2] bg-white px-3.5 py-2 text-[14.5px] text-[#26332D] font-medium"
                  >
                    {AREAS_OF_INTEREST.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="demo-message" className="block text-[13px] font-semibold text-[#606B63] mb-1.5">
                  General Message (Read-Only Presentation Placeholder)
                </label>
                <textarea
                  id="demo-message"
                  rows={3}
                  readOnly
                  disabled
                  value="Illustrative message preview: Interested in learning more about community participation concepts and programme overviews."
                  className="w-full rounded-[10px] border border-[#D8DED2] bg-[#F7F3E8]/80 px-3.5 py-2.5 text-[14px] text-[#606B63] cursor-not-allowed resize-none"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <Button type="submit" variant="primary">
                  Explore Participation Options
                </Button>
                <span className="text-[12.5px] text-[#606B63]">
                  Zero data transmitted or saved locally
                </span>
              </div>

              {showPreviewNote && (
                <div
                  role="status"
                  className="rounded-[14px] bg-[#E4EDE3] border border-[#125652]/25 p-4 text-[14px] text-[#26332D]"
                >
                  <p className="font-semibold text-[#125652]">
                    Presentation Preview Updated (No Submission Sent)
                  </p>
                  <p className="mt-1 text-[#606B63]">
                    You selected <strong className="text-[#26332D]">{selectedCategory}</strong> focused on{' '}
                    <strong className="text-[#26332D]">{selectedArea}</strong>. Because LEO Foundation is a frontend-only demonstration, no enquiry was recorded, transmitted or stored.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
