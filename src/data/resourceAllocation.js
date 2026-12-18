export const RESOURCE_ALLOCATION = [
  {
    id: 'alloc-education',
    category: 'Education Programmes',
    amount: 300000,
    formattedAmount: '₹3,00,000',
    percentage: 30,
    color: '#125652',
    description: 'Illustrative allocation for community reading rooms, learning material kits and mentoring coordination.',
  },
  {
    id: 'alloc-food',
    category: 'Food Support',
    amount: 200000,
    formattedAmount: '₹2,00,000',
    percentage: 20,
    color: '#E6B348',
    description: 'Sample allocation for organised community meal activities, dry ration kits and kitchen hygiene.',
  },
  {
    id: 'alloc-healthcare',
    category: 'Healthcare Awareness',
    amount: 150000,
    formattedAmount: '₹1,50,000',
    percentage: 15,
    color: '#1D6A61',
    description: 'Illustrative educational materials, hygiene awareness workshops and referral resource guides.',
  },
  {
    id: 'alloc-skills',
    category: 'Skill Development',
    amount: 100000,
    formattedAmount: '₹1,00,000',
    percentage: 10,
    color: '#AC4635',
    description: 'Sample workshop facilitation, digital literacy learning stations and women-led training modules.',
  },
  {
    id: 'alloc-environment',
    category: 'Environmental Initiatives',
    amount: 100000,
    formattedAmount: '₹1,00,000',
    percentage: 10,
    color: '#3B7A57',
    description: 'Illustrative native sapling care, waste segregation awareness kits and neighbourhood drives.',
  },
  {
    id: 'alloc-inclusion',
    category: 'Community Inclusion',
    amount: 50000,
    formattedAmount: '₹50,000',
    percentage: 5,
    color: '#9B6719',
    description: 'Sample elderly engagement circles, accessibility checklists and inclusive event design.',
  },
  {
    id: 'alloc-admin',
    category: 'Administration and Coordination',
    amount: 100000,
    formattedAmount: '₹1,00,000',
    percentage: 10,
    color: '#606B63',
    description: 'Essential coordination, safeguarding training, documentation and transparent reporting practices.',
  },
];

export const TOTAL_ALLOCATION_AMOUNT = RESOURCE_ALLOCATION.reduce((sum, r) => sum + r.amount, 0);
export const TOTAL_ALLOCATION_PERCENT = RESOURCE_ALLOCATION.reduce((sum, r) => sum + r.percentage, 0);

export const TRANSPARENCY_PILLARS = [
  {
    title: 'Programme Information',
    summary: 'Summarise illustrative activities, locations, intended community purpose and safeguarding notes.',
  },
  {
    title: 'Resource Organisation',
    summary: 'Explain how conceptual budgets separate direct programme categories from coordination support.',
  },
  {
    title: 'Activity Reporting',
    summary: 'Distinguish clearly between activity counts, session attendances and longer-term social outcomes.',
  },
  {
    title: 'Governance Awareness',
    summary: 'Highlight defined organisational responsibilities, community listening and oversight principles.',
  },
  {
    title: 'Financial Reporting',
    summary: 'Demonstrate a clear, accessible reporting structure ready for verified audited statements when active.',
  },
];
