export function ProgrammeCard({ programme, isSelected, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(programme.id)}
      aria-pressed={isSelected}
      className={`focus-ring w-full text-left rounded-[14px] border p-4 transition-all cursor-pointer flex items-start justify-between gap-3 ${
        isSelected
          ? 'bg-[#125652] text-white border-[#125652] shadow-sm'
          : 'bg-white text-[#26332D] border-[#D8DED2] hover:bg-[#E4EDE3]/65'
      }`}
    >
      <div>
        <span
          className={`text-[11.5px] font-semibold uppercase tracking-[0.14em] ${
            isSelected ? 'text-[#E6B348]' : 'text-[#9B6719]'
          }`}
        >
          Programme {programme.number}
        </span>
        <span className="block font-display text-[17.5px] font-medium mt-0.5 leading-snug">
          {programme.title}
        </span>
      </div>
      <span
        className={`mt-1 w-2 h-2 rounded-full shrink-0 ${
          isSelected ? 'bg-[#E6B348]' : 'bg-[#D8DED2]'
        }`}
        aria-hidden="true"
      />
    </button>
  );
}
