import { useState } from 'react';
import { IMPACT_MAP_NODES } from '../data/impactMetrics';
import {
  PROGRAMME_ACTIVITIES,
  TOTAL_DEMONSTRATION_ACTIVITIES,
} from '../data/programmeActivities';

export function ImpactVisualisation() {
  const [activeClusterId, setActiveClusterId] = useState(IMPACT_MAP_NODES[0].id);
  const [activeTab, setActiveTab] = useState('breakdown');

  const activeCluster =
    IMPACT_MAP_NODES.find((node) => node.id === activeClusterId) || IMPACT_MAP_NODES[0];
  const maxActivities = Math.max(...PROGRAMME_ACTIVITIES.map((a) => a.count));

  return (
    <div className="space-y-6">
      {/* Static Presentation Tabs */}
      <div
        role="tablist"
        aria-label="Impact reporting views"
        className="inline-flex flex-wrap gap-2 p-1.5 rounded-[12px] bg-[#E4EDE3] border border-[#D8DED2]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'breakdown'}
          onClick={() => setActiveTab('breakdown')}
          className={`focus-ring min-h-[42px] px-4 py-2 rounded-[8px] text-[14px] font-semibold transition-colors cursor-pointer ${
            activeTab === 'breakdown'
              ? 'bg-[#125652] text-white'
              : 'text-[#26332D] hover:bg-white/70'
          }`}
        >
          Activity Breakdown ({TOTAL_DEMONSTRATION_ACTIVITIES} Sessions)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'map'}
          onClick={() => setActiveTab('map')}
          className={`focus-ring min-h-[42px] px-4 py-2 rounded-[8px] text-[14px] font-semibold transition-colors cursor-pointer ${
            activeTab === 'map'
              ? 'bg-[#125652] text-white'
              : 'text-[#26332D] hover:bg-white/70'
          }`}
        >
          Illustrative Community Impact Map
        </button>
      </div>

      {activeTab === 'breakdown' ? (
        <div
          role="tabpanel"
          className="rounded-[20px] bg-white border border-[#D8DED2] p-6 sm:p-8 shadow-xs"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 mb-6 border-b border-[#D8DED2]">
            <div>
              <h3 className="font-display text-[22px] font-semibold text-[#26332D]">
                Underlying Activity Dataset Verification
              </h3>
              <p className="text-[14px] text-[#606B63] mt-1">
                Every logged activity in our demonstration dataset adds up cleanly to {TOTAL_DEMONSTRATION_ACTIVITIES} community programme activities.
              </p>
            </div>
            <span className="rounded-full bg-[#FFF0C8] border border-[#E6B348]/50 px-3 py-1 text-[12.5px] font-semibold text-[#9B6719] tabular-nums">
              Total: {TOTAL_DEMONSTRATION_ACTIVITIES} Activities
            </span>
          </div>

          <div className="space-y-5">
            {PROGRAMME_ACTIVITIES.map((item) => {
              const widthPercent = Math.round((item.count / maxActivities) * 100);
              return (
                <div key={item.id} className="space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <p className="font-display text-[17px] font-semibold text-[#26332D]">
                        {item.programme}
                      </p>
                      <p className="text-[13px] text-[#606B63]">
                        {item.activityType} • {item.locations} illustrative locations •{' '}
                        <span className="font-medium text-[#125652]">{item.illustrativeOutput}</span>
                      </p>
                    </div>
                    <span className="font-display text-[20px] font-semibold text-[#125652] tabular-nums">
                      {item.count} sessions
                    </span>
                  </div>
                  <div className="impact-bar-track" aria-hidden="true">
                    <div
                      className="impact-bar-fill bg-[#125652]"
                      style={{ width: `${widthPercent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div
          role="tabpanel"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-[20px] bg-white border border-[#D8DED2] p-6 sm:p-8 shadow-xs items-center"
        >
          {/* Original Illustrated SVG Community Impact Map */}
          <div className="lg:col-span-7">
            <svg
              viewBox="0 0 640 360"
              className="w-full h-auto rounded-[16px] bg-[#E4EDE3]/65 border border-[#D8DED2]"
              role="img"
              aria-label="Conceptual community clusters illustration map showing four fictional neighbourhood hubs"
            >
              {/* Soft topography / river path */}
              <path
                d="M0 245 C 140 215, 250 285, 390 240 C 500 205, 570 230, 640 210"
                fill="none"
                stroke="#B9D5CE"
                strokeWidth="16"
                strokeLinecap="round"
              />
              <path
                d="M150 95 L 315 160 L 475 110 M 315 160 L 350 275"
                fill="none"
                stroke="#125652"
                strokeOpacity="0.28"
                strokeWidth="2"
                strokeDasharray="6 6"
              />

              {[
                { id: 'north-cluster', cx: 150, cy: 95, label: 'Northern Cluster', count: 22 },
                { id: 'central-cluster', cx: 315, cy: 160, label: 'Central Town Hub', count: 24 },
                { id: 'east-cluster', cx: 475, cy: 110, label: 'Green Belt Ward', count: 12 },
                { id: 'south-cluster', cx: 350, cy: 275, label: 'Riverside Wing', count: 10 },
              ].map((pt) => {
                const selected = pt.id === activeClusterId;
                return (
                  <g
                    key={pt.id}
                    className="cursor-pointer"
                    onClick={() => setActiveClusterId(pt.id)}
                  >
                    <circle
                      cx={pt.cx}
                      cy={pt.cy}
                      r={selected ? 30 : 22}
                      fill={selected ? '#E6B348' : '#125652'}
                      fillOpacity={selected ? 0.25 : 0.14}
                    />
                    <circle
                      cx={pt.cx}
                      cy={pt.cy}
                      r={14}
                      fill={selected ? '#125652' : '#1D6A61'}
                      stroke="#FFFFFF"
                      strokeWidth="3"
                    />
                    <text
                      x={pt.cx}
                      y={pt.cy + 4}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="11"
                      fontWeight="700"
                    >
                      {pt.count}
                    </text>
                    <text
                      x={pt.cx}
                      y={pt.cy + 34}
                      textAnchor="middle"
                      fill="#26332D"
                      fontSize="12"
                      fontWeight="600"
                    >
                      {pt.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="flex flex-wrap gap-2">
              {IMPACT_MAP_NODES.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveClusterId(node.id)}
                  className={`focus-ring px-3 py-1.5 rounded-[8px] text-[12.5px] font-semibold border cursor-pointer transition-colors ${
                    node.id === activeClusterId
                      ? 'bg-[#125652] text-white border-[#125652]'
                      : 'bg-[#F7F3E8] text-[#26332D] border-[#D8DED2] hover:bg-[#E4EDE3]'
                  }`}
                >
                  {node.region.split(' (')[0]}
                </button>
              ))}
            </div>

            <div className="rounded-[14px] bg-[#F7F3E8] border border-[#D8DED2] p-5 space-y-3">
              <p className="text-[12px] font-semibold uppercase tracking-wider text-[#9B6719]">
                {activeCluster.activitiesCount} Illustrative Activities
              </p>
              <h4 className="font-display text-[21px] font-semibold text-[#26332D]">
                {activeCluster.region}
              </h4>
              <p className="text-[14px] font-medium text-[#125652]">{activeCluster.focus}</p>
              <ul className="space-y-1.5 pt-2 border-t border-[#D8DED2] text-[14px] text-[#606B63]">
                {activeCluster.highlights.map((hl) => (
                  <li key={hl} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E6B348]" aria-hidden="true" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
