import { useState } from 'react';
import { PROGRAMMES } from '../data/programmes';
import { ProgrammeCard } from './ProgrammeCard';
import { ProgrammeDetails } from './ProgrammeDetails';

export function ProgrammeExplorer() {
  const [selectedId, setSelectedId] = useState(PROGRAMMES[0].id);
  const selectedProgramme =
    PROGRAMMES.find((p) => p.id === selectedId) || PROGRAMMES[0];

  return (
    <div className="space-y-8">
      {/* 10-Programme Asymmetric Selector Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {PROGRAMMES.map((programme) => (
          <ProgrammeCard
            key={programme.id}
            programme={programme}
            isSelected={programme.id === selectedId}
            onSelect={setSelectedId}
          />
        ))}
      </div>

      {/* Featured Asymmetric Programme Detail View */}
      <ProgrammeDetails programme={selectedProgramme} />
    </div>
  );
}
