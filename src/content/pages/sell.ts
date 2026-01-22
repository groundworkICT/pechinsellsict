// Sell page content configuration
import { PageContent } from '@/types/content';

export const sellContent: PageContent = {
  slug: 'sell',
  seo: {
    title: 'Sell Your Home in Wichita | Pechin Group ICT',
    description: 'Selling is a strategy problem, not a luck problem. Thoughtful pricing, clear communication, and organized process for Wichita home sellers.',
  },
  hero: {
    headline: 'Selling Is a Strategy Problem, Not a Luck Problem',
    subheadline: 'Selling a home is not about hoping for the right buyer at the right time. It is about making a series of good decisions around pricing, timing, and presentation.',
    backgroundImage: '/images/House-With-Keys.jpeg',
  },
  sections: [
    {
      id: 'intro',
      type: 'text-image',
      content: {
        title: '',
        paragraphs: [
          'Our role is to help you understand those decisions clearly, so the process feels organized and predictable rather than stressful.',
        ],
      },
    },
    {
      id: 'pricing-timing',
      type: 'features',
      content: {
        title: 'Pricing & Timing: How We Approach It',
        subtitle: 'Every home and situation is different, but these are the factors we evaluate together.',
        items: [
          {
            title: 'Positioning',
            description: 'How your home compares to others on the market, and how to stand out for the right reasons.',
          },
          {
            title: 'Comparable Sales',
            description: 'What recent sales actually tell us, and how to use that data responsibly.',
          },
          {
            title: 'Demand & Timing',
            description: 'How current buyer activity affects pricing and strategy, and when adjusting course makes sense.',
          },
          {
            title: 'Condition & Presentation',
            description: 'How repairs, updates, and cleanliness influence buyer perception and negotiation.',
          },
          {
            title: 'Concessions & Terms',
            description: 'When concessions help a sale move forward, and when they are better avoided.',
          },
        ],
      },
    },
    {
      id: 'prep-checklist',
      type: 'process-steps',
      content: {
        title: 'Prep Checklist',
        subtitle: 'Preparation often determines how smoothly a sale goes.',
        steps: [
          {
            number: 1,
            title: 'Before Listing',
            description: 'Identify repairs or improvements that offer the best return. Declutter and prepare spaces for showings. Coordinate staging or light styling if appropriate.',
          },
          {
            number: 2,
            title: 'Marketing',
            description: 'Professional photography. Listing presentation and launch strategy. Showing plan that fits your schedule.',
          },
          {
            number: 3,
            title: 'During the Sale',
            description: 'Monitor feedback and activity. Adjust strategy if needed. Keep deadlines and details organized.',
          },
        ],
      },
    },
    {
      id: 'communication',
      type: 'features',
      content: {
        title: 'Communication Commitments',
        subtitle: 'Clear communication reduces stress. Here is what you can expect from us:',
        items: [
          {
            title: 'Regular Updates',
            description: 'Regular updates on showings, feedback, and activity.',
          },
          {
            title: 'Clear Explanations',
            description: 'Clear explanations of offers and next steps.',
          },
          {
            title: 'Availability',
            description: 'Availability to answer questions as they arise.',
          },
          {
            title: 'No Surprises',
            description: 'No surprises when decisions need to be made. You will always know where things stand.',
          },
        ],
      },
    },
    {
      id: 'proof-strip',
      type: 'proof-strip',
      content: [
        { quote: 'Our home sold in a good amount of time.' },
        { quote: 'They went above and beyond to resolve issues.' },
        { quote: 'Strong communication and follow-through throughout the process.' },
      ],
    },
    {
      id: 'cta',
      type: 'cta-banner',
      content: {
        title: 'Get a Pricing & Timing Plan',
        subtitle: "If you're considering selling, the first step is understanding your options.",
        cta: {
          label: 'Get a Pricing & Timing Plan',
          href: '/contact',
          variant: 'primary',
        },
        noPressureMessage: 'No obligation. No pressure. Just a clear plan.',
      },
    },
  ],
  proofQuotes: [
    { quote: 'Our home sold in a good amount of time.', category: 'selling' },
    { quote: 'They went above and beyond to resolve issues.', category: 'selling' },
    { quote: 'Strong communication and follow-through throughout the process.', category: 'selling' },
  ],
};
