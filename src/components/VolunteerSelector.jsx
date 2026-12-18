import { useMemo, useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import {
  VOLUNTEER_INTEREST_OPTIONS,
  VOLUNTEER_PREFERENCE_OPTIONS,
  VOLUNTEER_ROLES,
} from '../data/volunteerRoles';
import { DemoNotice } from './DemoNotice';

export function VolunteerSelector() {
  const [selectedInterest, setSelectedInterest] = useState('All Interests');
  const [selectedPreference, setSelectedPreference] = useState('All Preferences');

  const filteredRoles = useMemo(() => {
    return VOLUNTEER_ROLES.filter((role) => {
      const matchInterest =
        selectedInterest === 'All Interests' || role.interest === selectedInterest;
      const matchPreference =
        selectedPreference === 'All Preferences' ||
        role.preferences.includes(selectedPreference);
      return matchInterest && matchPreference;
    });
  }, [selectedInterest, selectedPreference]);

  return (
    <div className="space-y-8">
      {/* Non-personal exploration filter bar */}
      <div className="rounded-[18px] bg-white border border-[#D8DED2] p-6 shadow-xs space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="volunteer-interest-select"
              className="block text-[13px] font-semibold uppercase tracking-wider text-[#9B6719] mb-2"
            >
              Area of Interest (Exploration Only)
            </label>
            <select
              id="volunteer-interest-select"
              value={selectedInterest}
              onChange={(e) => setSelectedInterest(e.target.value)}
              className="focus-ring w-full min-h-[46px] rounded-[10px] border border-[#D8DED2] bg-[#F7F3E8] px-4 py-2.5 text-[15px] text-[#26332D] font-medium"
            >
              {VOLUNTEER_INTEREST_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="volunteer-preference-select"
              className="block text-[13px] font-semibold uppercase tracking-wider text-[#9B6719] mb-2"
            >
              Participation Preference
            </label>
            <select
              id="volunteer-preference-select"
              value={selectedPreference}
              onChange={(e) => setSelectedPreference(e.target.value)}
              className="focus-ring w-full min-h-[46px] rounded-[10px] border border-[#D8DED2] bg-[#F7F3E8] px-4 py-2.5 text-[15px] text-[#26332D] font-medium"
            >
              {VOLUNTEER_PREFERENCE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#D8DED2]/80">
          <p className="text-[14px] text-[#606B63]">
            Showing <strong className="text-[#125652]">{filteredRoles.length}</strong> illustrative volunteer role{' '}
            {filteredRoles.length === 1 ? 'category' : 'categories'}
          </p>
          {(selectedInterest !== 'All Interests' || selectedPreference !== 'All Preferences') && (
            <button
              type="button"
              onClick={() => {
                setSelectedInterest('All Interests');
                setSelectedPreference('All Preferences');
              }}
              className="focus-ring text-[13.5px] font-semibold text-[#125652] underline cursor-pointer"
            >
              Reset role filters
            </button>
          )}
        </div>
      </div>

      {/* Role Cards */}
      {filteredRoles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredRoles.map((role) => (
            <article
              key={role.id}
              className="rounded-[16px] bg-white border border-[#D8DED2] p-5 flex flex-col justify-between shadow-xs"
            >
              <div>
                <span className="inline-block rounded-full bg-[#E4EDE3] px-3 py-1 text-[11.5px] font-semibold text-[#125652] mb-3">
                  {role.interest}
                </span>
                <h3 className="font-display text-[19px] font-semibold text-[#26332D]">
                  {role.title}
                </h3>
                <p className="text-[14px] text-[#606B63] leading-relaxed mt-2">
                  {role.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#D8DED2]/80 space-y-2">
                <p className="text-[12px] font-medium text-[#9B6719]">
                  {role.preferences.join(' • ')}
                </p>
                <p className="text-[12px] text-[#606B63] leading-snug">
                  {role.safeguardingNote}
                </p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-[16px] bg-white border border-[#D8DED2] p-8 text-center">
          <p className="font-display text-[20px] text-[#26332D]">
            No illustrative role matches that exact combination.
          </p>
          <p className="text-[14px] text-[#606B63] mt-1">
            Try selecting “All Preferences” or resetting the interest filter above.
          </p>
        </div>
      )}

      {/* Safeguarding + Demonstration Notice */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <DemoNotice text={BRAND_CONFIG.demonstrationNotices.volunteers} variant="warm" />
        <div className="rounded-[10px] border border-[#D8DED2] bg-white px-4 py-3 flex items-start gap-2.5 text-[13px] text-[#606B63]">
          <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-[#125652]" aria-hidden="true" />
          <span>
            <strong className="text-[#26332D]">Volunteer Safeguarding:</strong> Actual volunteer participation must involve appropriate organisational procedures, orientation, supervision, training and safety assessment. Visitors cannot contact fictional beneficiaries.
          </span>
        </div>
      </div>
    </div>
  );
}
