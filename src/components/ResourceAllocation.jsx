import { useState } from 'react';
import {
  RESOURCE_ALLOCATION,
  TOTAL_ALLOCATION_PERCENT,
} from '../data/resourceAllocation';

/**
 * Renders an accessible proportional SVG donut + stacked bar + structured financial table
 * representing the ₹10,00,000 fictional demonstration allocation.
 */
export function ResourceAllocation() {
  const [selectedId, setSelectedId] = useState(RESOURCE_ALLOCATION[0].id);
  const selectedItem =
    RESOURCE_ALLOCATION.find((item) => item.id === selectedId) || RESOURCE_ALLOCATION[0];

  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  let cumulativePercent = 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Visualisation column */}
      <div className="lg:col-span-5 rounded-[18px] bg-white border border-[#D8DED2] p-6 sm:p-7 shadow-xs">
        <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-6">
          <div className="relative w-[196px] h-[196px] shrink-0">
            <svg
              viewBox="0 0 200 200"
              className="w-full h-full -rotate-90"
              role="img"
              aria-label="Fictional resource allocation donut chart totalling ₹10,00,000 (100%)"
            >
              <circle
                cx="100"
                cy="100"
                r={radius}
                fill="none"
                stroke="#F7F3E8"
                strokeWidth="26"
              />
              {RESOURCE_ALLOCATION.map((slice) => {
                const dashLength = (slice.percentage / 100) * circumference;
                const dashOffset = -(cumulativePercent / 100) * circumference;
                cumulativePercent += slice.percentage;
                const isSelected = slice.id === selectedId;

                return (
                  <circle
                    key={slice.id}
                    cx="100"
                    cy="100"
                    r={radius}
                    fill="none"
                    stroke={slice.color}
                    strokeWidth={isSelected ? '30' : '25'}
                    strokeDasharray={`${dashLength} ${circumference - dashLength}`}
                    strokeDashoffset={dashOffset}
                    className="cursor-pointer transition-all duration-200"
                    onClick={() => setSelectedId(slice.id)}
                  />
                );
              })}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-4">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#606B63]">
                Sample Total
              </span>
              <span className="font-display text-[21px] font-semibold text-[#125652] tabular-nums">
                ₹10,00,000
              </span>
              <span className="text-[12px] font-medium text-[#9B6719]">
                {TOTAL_ALLOCATION_PERCENT}% Model
              </span>
            </div>
          </div>

          <div className="flex-1 w-full">
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#9B6719] mb-1">
              Selected Category Detail
            </p>
            <h3 className="font-display text-[20px] font-semibold text-[#26332D]">
              {selectedItem.category}
            </h3>
            <p className="text-[15px] font-semibold text-[#125652] mt-1 tabular-nums">
              {selectedItem.formattedAmount} ({selectedItem.percentage}%)
            </p>
            <p className="text-[14px] text-[#606B63] mt-2 leading-relaxed">
              {selectedItem.description}
            </p>
          </div>
        </div>

        {/* Proportional Horizontal Stacked Bar */}
        <div className="mt-6 pt-5 border-t border-[#D8DED2]">
          <p className="text-[12px] font-semibold text-[#606B63] mb-2">
            Proportional Distribution (Interactive — select any segment or row)
          </p>
          <div className="allocation-stacked-bar" role="presentation">
            {RESOURCE_ALLOCATION.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                title={`${item.category}: ${item.formattedAmount} (${item.percentage}%)`}
                aria-label={`Select ${item.category}: ${item.formattedAmount}, ${item.percentage} percent`}
                style={{
                  width: `${item.percentage}%`,
                  backgroundColor: item.color,
                }}
                className="allocation-segment focus-ring cursor-pointer border-r border-white/40 last:border-r-0"
              />
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
            {RESOURCE_ALLOCATION.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`focus-ring inline-flex items-center gap-1.5 text-[12px] rounded-xs px-1 py-0.5 cursor-pointer ${
                  selectedId === item.id ? 'font-semibold text-[#125652] underline' : 'text-[#606B63]'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: item.color }}
                  aria-hidden="true"
                />
                <span>
                  {item.category} ({item.percentage}%)
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Accessible Financial Table */}
      <div className="lg:col-span-7 rounded-[18px] bg-white border border-[#D8DED2] overflow-hidden shadow-xs">
        <div className="px-6 py-4 bg-[#E4EDE3]/60 border-b border-[#D8DED2] flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-[19px] font-semibold text-[#26332D]">
            Illustrative Resource Allocation Breakdown
          </h3>
          <span className="text-[12.5px] font-medium text-[#606B63]">
            Fictional Model Dataset
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#D8DED2] text-[12.5px] uppercase tracking-wider text-[#606B63] bg-[#F7F3E8]/70">
                <th scope="col" className="py-3.5 px-5 font-semibold">
                  Programme Category
                </th>
                <th scope="col" className="py-3.5 px-4 font-semibold text-right">
                  Illustrative Allocation
                </th>
                <th scope="col" className="py-3.5 px-5 font-semibold text-right">
                  Share
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D8DED2] text-[15px]">
              {RESOURCE_ALLOCATION.map((row) => {
                const isSelected = row.id === selectedId;
                return (
                  <tr
                    key={row.id}
                    onClick={() => setSelectedId(row.id)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-[#E4EDE3]/55' : 'hover:bg-[#F7F3E8]/70'
                    }`}
                  >
                    <td className="py-3.5 px-5 font-medium text-[#26332D]">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-3 h-3 rounded-full shrink-0"
                          style={{ backgroundColor: row.color }}
                          aria-hidden="true"
                        />
                        <span>{row.category}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right font-semibold text-[#125652] tabular-nums whitespace-nowrap">
                      {row.formattedAmount}
                    </td>
                    <td className="py-3.5 px-5 text-right font-medium text-[#26332D] tabular-nums whitespace-nowrap">
                      {row.percentage}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-[#125652]/30 bg-[#125652] text-white font-semibold">
                <th scope="row" className="py-4 px-5 text-left">
                  Total Illustrative Model
                </th>
                <td className="py-4 px-4 text-right tabular-nums whitespace-nowrap">
                  ₹10,00,000
                </td>
                <td className="py-4 px-5 text-right tabular-nums whitespace-nowrap">
                  {TOTAL_ALLOCATION_PERCENT}%
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
