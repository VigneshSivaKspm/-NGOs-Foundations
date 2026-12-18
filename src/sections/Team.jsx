import { BRAND_CONFIG } from '../config/brand';
import { TEAM_MEMBERS } from '../data/team';
import { DemoNotice } from '../components/DemoNotice';
import { SectionHeading } from '../components/SectionHeading';

/**
 * Handcrafted illustrative SVG portrait emblem so real people's photographs
 * are never misrepresented as fictional employees.
 */
function IllustrativePortrait({ initials, accent, backdrop }) {
  return (
    <div
      className="w-24 h-24 rounded-full flex items-center justify-center border border-[#D8DED2] shadow-xs relative overflow-hidden shrink-0"
      style={{ backgroundColor: backdrop }}
      role="img"
      aria-label={`Illustrative portrait placeholder for fictional profile ${initials}`}
    >
      <svg viewBox="0 0 96 96" className="w-full h-full" aria-hidden="true">
        <circle cx="48" cy="36" r="14" fill={accent} fillOpacity="0.22" />
        <path
          d="M22 86 C 24 62, 72 62, 74 86"
          fill={accent}
          fillOpacity="0.18"
        />
        <circle cx="48" cy="48" r="44" fill="none" stroke={accent} strokeOpacity="0.22" strokeWidth="1.5" />
      </svg>
      <span
        className="absolute font-display text-[24px] font-semibold tracking-tight"
        style={{ color: accent }}
      >
        {initials}
      </span>
    </div>
  );
}

export function Team() {
  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="section-pad bg-[#F7F3E8] border-b border-[#D8DED2]"
    >
      <div className="container-editorial space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6" data-aos="fade-up">
          <SectionHeading
            headingId="team-heading"
            eyebrow="Demonstration Foundation Team"
            title="The People Behind the Purpose."
            description="Six fictional coordinator roles illustrating how a community-centred foundation organises leadership, education, volunteer orientation and sustainability."
          />
          <DemoNotice
            text={BRAND_CONFIG.demonstrationNotices.team}
            variant="warm"
            className="shrink-0"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM_MEMBERS.map((member, idx) => (
            <article
              key={member.id}
              data-aos="fade-up"
              data-aos-delay={Math.min((idx % 3) * 80, 160)}
              className="rounded-[18px] bg-white border border-[#D8DED2] p-6 shadow-xs flex flex-col justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <IllustrativePortrait
                  initials={member.initials}
                  accent={member.accent}
                  backdrop={member.backdrop}
                />
                <div>
                  <span className="inline-block rounded-full bg-[#F7F3E8] border border-[#D8DED2] px-2.5 py-0.5 text-[11px] font-semibold text-[#9B6719] mb-1.5">
                    Fictional Profile
                  </span>
                  <h3 className="font-display text-[21px] font-semibold text-[#26332D]">
                    {member.name}
                  </h3>
                  <p className="text-[13.5px] font-semibold text-[#125652] mt-0.5">
                    {member.role}
                  </p>
                </div>
              </div>

              <p className="text-[14.5px] text-[#606B63] leading-relaxed pt-3 border-t border-[#D8DED2]/70">
                {member.summary}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
