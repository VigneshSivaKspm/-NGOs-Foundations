import { CheckCircle2 } from 'lucide-react';
import { Button } from './Button';

export function ProgrammeDetails({ programme }) {
  if (!programme) return null;

  return (
    <div className="rounded-[20px] bg-white border border-[#D8DED2] overflow-hidden shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-6 photo-zoom-wrap rounded-none min-h-[260px] lg:min-h-[420px]">
          <img
            src={programme.image}
            alt={programme.imageAlt}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#9B6719]">
                Programme {programme.number} • {programme.shortName}
              </span>
              <span className="rounded-full bg-[#FFF0C8] border border-[#E6B348]/50 px-3 py-0.5 text-[11.5px] font-semibold text-[#9B6719]">
                Illustrative Concept
              </span>
            </div>

            <h3 className="type-programme-heading text-[#26332D]">{programme.title}</h3>
            <p className="type-body text-[#606B63] mt-3">{programme.purpose}</p>

            <div className="mt-6 pt-5 border-t border-[#D8DED2]">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#125652] mb-3">
                Illustrative Activities
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {programme.activities.map((activity) => (
                  <li
                    key={activity}
                    className="flex items-start gap-2 text-[14px] text-[#26332D]"
                  >
                    <CheckCircle2
                      className="w-4 h-4 shrink-0 mt-0.5 text-[#1D6A61]"
                      strokeWidth={1.85}
                      aria-hidden="true"
                    />
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-[#D8DED2]">
            <p className="text-[13px] text-[#606B63] leading-relaxed">{programme.note}</p>
            <Button href={programme.targetSection} variant="primary">
              {programme.ctaLabel}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
