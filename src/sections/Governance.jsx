import { ShieldCheck } from 'lucide-react';
import {
  CORE_VALUES,
  GOVERNANCE_RESPONSIBILITIES,
} from '../data/governance';
import { DemoNotice } from '../components/DemoNotice';
import { SectionHeading } from '../components/SectionHeading';

export function Governance() {
  return (
    <section
      id="governance"
      aria-labelledby="governance-heading"
      className="section-pad bg-white border-b border-[#D8DED2]"
    >
      <div className="container-editorial space-y-12">
        <div data-aos="fade-up">
          <SectionHeading
            headingId="governance-heading"
            eyebrow="Organisation Values and Governance"
            title="Compassion Guided by Responsibility."
            description="Ethical community initiatives rely on clear values, defined organisational responsibilities and everyday safeguarding practices."
          />
        </div>

        {/* 8 Core Values */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" data-aos="fade-up">
          {CORE_VALUES.map((val, idx) => (
            <div
              key={val.id}
              className="rounded-[16px] bg-[#F7F3E8]/75 border border-[#D8DED2] p-5 flex flex-col justify-between"
            >
              <div>
                <span className="text-[12px] font-semibold text-[#9B6719] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-[19px] font-semibold text-[#125652] mt-1">
                  {val.title}
                </h3>
                <p className="text-[14px] text-[#606B63] mt-2 leading-relaxed">
                  {val.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Conceptual Governance Architecture */}
        <div
          className="rounded-[20px] bg-[#E4EDE3]/60 border border-[#D8DED2] p-6 sm:p-8 space-y-6"
          data-aos="fade-up"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-[24px] font-semibold text-[#26332D]">
                Conceptual Governance Responsibility Map
              </h3>
              <p className="text-[14.5px] text-[#606B63] mt-1">
                Illustrative organisational responsibility categories—not actual board resolutions, regulatory filings or legal compliance documents.
              </p>
            </div>
            <DemoNotice text="Conceptual governance illustration — demonstration only." variant="light" />
          </div>

          {/* Original Conceptual Governance SVG Diagram */}
          <div className="rounded-[16px] bg-white border border-[#D8DED2] p-4 sm:p-6">
            <svg
              viewBox="0 0 920 150"
              className="w-full h-auto hidden md:block mb-4"
              role="img"
              aria-label="Conceptual governance flow connecting Strategic Direction to Community Engagement, Programme Coordination, Resource Management, Volunteer Coordination, Financial Administration and Safeguarding"
            >
              <line x1="70" y1="75" x2="850" y2="75" stroke="#125652" strokeOpacity="0.28" strokeWidth="2" />
              {[
                { x: 70, label: 'Strategy' },
                { x: 200, label: 'Programmes' },
                { x: 330, label: 'Resources' },
                { x: 460, label: 'Volunteers' },
                { x: 590, label: 'Finance' },
                { x: 720, label: 'Community' },
                { x: 850, label: 'Safeguarding' },
              ].map((node, i) => (
                <g key={node.label}>
                  <circle
                    cx={node.x}
                    cy={75}
                    r="20"
                    fill={i === 6 ? '#E6B348' : '#125652'}
                  />
                  <text
                    x={node.x}
                    y={80}
                    textAnchor="middle"
                    fill={i === 6 ? '#103832' : '#FFFFFF'}
                    fontSize="12"
                    fontWeight="700"
                  >
                    0{i + 1}
                  </text>
                  <text
                    x={node.x}
                    y={120}
                    textAnchor="middle"
                    fill="#26332D"
                    fontSize="12.5"
                    fontWeight="600"
                  >
                    {node.label}
                  </text>
                </g>
              ))}
            </svg>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {GOVERNANCE_RESPONSIBILITIES.map((item) => (
                <div
                  key={item.id}
                  className="rounded-[12px] bg-[#F7F3E8]/70 border border-[#D8DED2] p-4"
                >
                  <div className="flex items-center gap-2 text-[#125652] font-semibold text-[15px] font-display">
                    <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{item.role}</span>
                  </div>
                  <p className="text-[13.5px] text-[#606B63] mt-1.5 leading-relaxed">
                    {item.scope}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
