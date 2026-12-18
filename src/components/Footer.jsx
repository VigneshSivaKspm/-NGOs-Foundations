import { Clock, Globe, Mail, MapPin, Phone, Share2 } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { BrandLogo } from './BrandLogo';
import { DeveloperCredit } from './DeveloperCredit';

export function Footer() {
  return (
    <footer className="bg-[#103832] text-[#F7F3E8] pt-16 pb-8 border-t border-[#1D6A61]/40">
      <div className="container-editorial">
        {/* Top Organisation Statements */}
        <div className="pb-12 mb-12 border-b border-white/15 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#E6B348] mb-3">
              {BRAND_CONFIG.organisationName}
            </p>
            <p className="font-display text-[28px] sm:text-[36px] leading-tight text-[#F7F3E8]">
              Kindness connects us.
              <br />
              Purpose moves us forward.
            </p>
          </div>
          <p className="text-[14px] text-[#B9D5CE] max-w-md leading-relaxed">
            A community-centred nonprofit demonstration built around human dignity, responsible governance and transparent communication.
          </p>
        </div>

        {/* 5-Column Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Column 1 — Organisation Identity */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="dark" size="desktop" />
            <p className="text-[14.5px] text-[#B9D5CE] leading-relaxed max-w-sm">
              Explore community development, education, empowerment, wellbeing, environmental responsibility and meaningful participation through a professionally designed nonprofit demonstration experience.
            </p>
          </div>

          {/* Column 2 — Our Programmes */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-[17px] font-semibold text-[#F7F3E8] mb-4">
              Our Programmes
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#B9D5CE]">
              <li><a href="#education" className="focus-ring hover:text-[#E6B348] transition-colors">Education</a></li>
              <li><a href="#healthcare" className="focus-ring hover:text-[#E6B348] transition-colors">Healthcare Awareness</a></li>
              <li><a href="#food-support" className="focus-ring hover:text-[#E6B348] transition-colors">Food Support</a></li>
              <li><a href="#empowerment" className="focus-ring hover:text-[#E6B348] transition-colors">Women Empowerment</a></li>
              <li><a href="#empowerment" className="focus-ring hover:text-[#E6B348] transition-colors">Skill Development</a></li>
              <li><a href="#environment" className="focus-ring hover:text-[#E6B348] transition-colors">Environment</a></li>
              <li><a href="#inclusion" className="focus-ring hover:text-[#E6B348] transition-colors">Community Inclusion</a></li>
            </ul>
          </div>

          {/* Column 3 — Get Involved */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-[17px] font-semibold text-[#F7F3E8] mb-4">
              Get Involved
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#B9D5CE]">
              <li><a href="#volunteers" className="focus-ring hover:text-[#E6B348] transition-colors">Volunteer Opportunities</a></li>
              <li><a href="#csr-collaboration" className="focus-ring hover:text-[#E6B348] transition-colors">Collaboration Concepts</a></li>
              <li><a href="#events" className="focus-ring hover:text-[#E6B348] transition-colors">Community Events</a></li>
              <li><a href="#contribution-preview" className="focus-ring hover:text-[#E6B348] transition-colors">Contribution Preview</a></li>
              <li><a href="#programmes" className="focus-ring hover:text-[#E6B348] transition-colors">Programme Information</a></li>
            </ul>
          </div>

          {/* Column 4 — Foundation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-[17px] font-semibold text-[#F7F3E8] mb-4">
              Foundation
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#B9D5CE]">
              <li><a href="#mission" className="focus-ring hover:text-[#E6B348] transition-colors">Our Mission</a></li>
              <li><a href="#about" className="focus-ring hover:text-[#E6B348] transition-colors">About Us</a></li>
              <li><a href="#impact" className="focus-ring hover:text-[#E6B348] transition-colors">Social Impact</a></li>
              <li><a href="#transparency" className="focus-ring hover:text-[#E6B348] transition-colors">Transparency</a></li>
              <li><a href="#team" className="focus-ring hover:text-[#E6B348] transition-colors">Our Team</a></li>
              <li><a href="#insights" className="focus-ring hover:text-[#E6B348] transition-colors">Insights</a></li>
            </ul>
          </div>

          {/* Column 5 — Contact */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-[17px] font-semibold text-[#F7F3E8] mb-4">
              Contact
            </h3>
            <p className="flex items-start gap-2 text-[13.5px] text-[#B9D5CE]">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#E6B348]" aria-hidden="true" />
              <span>{BRAND_CONFIG.contact.address}</span>
            </p>
            <p className="flex items-center gap-2 text-[13.5px] text-[#B9D5CE]">
              <Phone className="w-4 h-4 shrink-0 text-[#E6B348]" aria-hidden="true" />
              <span>{BRAND_CONFIG.contact.phone}</span>
            </p>
            <p className="flex items-center gap-2 text-[13.5px] text-[#B9D5CE]">
              <Mail className="w-4 h-4 shrink-0 text-[#E6B348]" aria-hidden="true" />
              <span>{BRAND_CONFIG.contact.email}</span>
            </p>
            <p className="flex items-start gap-2 text-[13px] text-[#B9D5CE]">
              <Clock className="w-4 h-4 shrink-0 mt-0.5 text-[#E6B348]" aria-hidden="true" />
              <span>
                {BRAND_CONFIG.contact.officeHours}
                <br />
                {BRAND_CONFIG.contact.closedNote}
              </span>
            </p>
            <div className="pt-2">
              <p className="text-[11.5px] text-[#B9D5CE]/80 mb-2">
                Demonstration Social Placeholders
              </p>
              <div className="flex items-center gap-2">
                <a
                  href="#contact"
                  aria-label="Community portal placeholder (demonstration only)"
                  className="focus-ring inline-flex items-center justify-center w-9 h-9 rounded-[8px] bg-white/10 hover:bg-white/20 text-[#F7F3E8]"
                >
                  <Globe className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#insights"
                  aria-label="Share insights placeholder (demonstration only)"
                  className="focus-ring inline-flex items-center justify-center w-9 h-9 rounded-[8px] bg-white/10 hover:bg-white/20 text-[#F7F3E8]"
                >
                  <Share2 className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Notice & Legal Placeholders */}
        <div className="pt-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 text-[13px] text-[#B9D5CE]">
            <p>Copyright © {BRAND_CONFIG.organisationName}. All demonstration rights reserved.</p>
            <div className="flex flex-wrap items-center gap-5">
              <a href="#faq" className="focus-ring hover:text-[#E6B348] transition-colors">
                Privacy Policy (Placeholder)
              </a>
              <a href="#faq" className="focus-ring hover:text-[#E6B348] transition-colors">
                Terms &amp; Conditions (Placeholder)
              </a>
              <span className="text-[#E6B348] font-medium">
                Demonstration Website Notice
              </span>
            </div>
          </div>

          <p className="text-[12.5px] leading-relaxed text-[#B9D5CE]/85 max-w-5xl">
            {BRAND_CONFIG.demonstrationNotices.footer}
          </p>

          {/* Mandatory Legendary One Developer Attribution beneath every other footer element */}
          <DeveloperCredit />
        </div>
      </div>
    </footer>
  );
}
