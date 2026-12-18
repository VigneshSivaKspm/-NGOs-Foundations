// Underlying demonstration activity dataset whose counts sum exactly to 68 community programme activities.
export const PROGRAMME_ACTIVITIES = [
  {
    id: 'act-education',
    programme: 'Education for Opportunities',
    activityType: 'Supervised Learning & Reading Sessions',
    count: 24,
    locations: 4,
    illustrativeOutput: '300 learners & 450 educational resource kits',
    note: 'Sample learning sessions held across four demonstration neighbourhood centres.',
  },
  {
    id: 'act-food',
    programme: 'Food Security & Nutrition Support',
    activityType: 'Organised Community Meal Activities',
    count: 12,
    locations: 3,
    illustrativeOutput: '2,400 sample meal servings & 180 food kits',
    note: 'Illustrative community kitchen and respectful shared meal activities.',
  },
  {
    id: 'act-skills',
    programme: 'Women Empowerment & Skill Development',
    activityType: 'Digital & Vocational Learning Workshops',
    count: 10,
    locations: 4,
    illustrativeOutput: '120 workshop participants across 6 skill areas',
    note: 'Core demonstration workshop series (part of 16 total modular sessions across cohorts).',
  },
  {
    id: 'act-healthcare',
    programme: 'Community Healthcare Awareness',
    activityType: 'Hygiene & Preventive Health Awareness Sessions',
    count: 8,
    locations: 4,
    illustrativeOutput: '400 fictional session attendances',
    note: 'Educational awareness sessions only; clinical services require qualified medical professionals.',
  },
  {
    id: 'act-inclusion',
    programme: 'Elderly Welfare & Social Inclusion',
    activityType: 'Intergenerational & Accessibility Sessions',
    count: 8,
    locations: 2,
    illustrativeOutput: '80 fictional community participants',
    note: 'Community participation circles, senior digital support and accessibility awareness.',
  },
  {
    id: 'act-environment',
    programme: 'Environmental Sustainability',
    activityType: 'Community Cleanliness & Sapling Care Drives',
    count: 6,
    locations: 3,
    illustrativeOutput: '600 sample saplings & 150 volunteer records',
    note: 'Paired with 12 neighbourhood environmental awareness talks.',
  },
];

// Verification guard: 24 + 12 + 10 + 8 + 8 + 6 = 68
export const TOTAL_DEMONSTRATION_ACTIVITIES = PROGRAMME_ACTIVITIES.reduce(
  (total, item) => total + item.count,
  0
);
