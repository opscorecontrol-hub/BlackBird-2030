export const TIERS = [
  {
    id: 'Starter',
    name: 'Starter',
    price: 47,
    blurb: 'For a single professional getting started.',
    features: [
      'Community forum access',
      'Monthly newsletter',
      'Read-only access to resource library',
      'Discord community (read-only)',
    ],
    limits: {
      seats: 1,
      contentItems: 10,
      eventsPerMonth: 1,
    },
  },
  {
    id: 'Growth',
    name: 'Growth',
    price: 97,
    blurb: 'For a growing team.',
    features: [
      'Everything in Starter',
      'Full resource library access (articles, guides, templates)',
      'Monthly live events & workshops',
      'Private Discord channels',
      'Priority email support',
    ],
    limits: {
      seats: 5,
      contentItems: 100,
      eventsPerMonth: 4,
    },
  },
  {
    id: 'Scale',
    name: 'Scale',
    price: 197,
    blurb: 'For larger teams needing dedicated support.',
    features: [
      'Everything in Growth',
      'Unlimited team seats',
      'Unlimited resource library access',
      'Priority support with 24h SLA',
      'Quarterly strategy sessions',
      'Custom onboarding',
      'API access (coming soon)',
    ],
    limits: {
      seats: -1,
      contentItems: -1,
      eventsPerMonth: -1,
    },
  },
];

export function getTierById(id) {
  return TIERS.find(t => t.id === id) || TIERS[0];
}