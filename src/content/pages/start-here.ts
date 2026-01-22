// Start Here page content configuration
import { PageContent } from '@/types/content';

export const startHereContent: PageContent = {
  slug: 'start-here',
  seo: {
    title: 'Start Here | Pechin Group ICT',
    description: "If you're feeling unsure about real estate, that's normal. Here's what matters first and what we can do in a first conversation.",
  },
  hero: {
    headline: 'Start Here',
    subheadline: "If you're feeling unsure, that's normal.",
    backgroundImage: '/images/bg/03.jpg',
  },
  sections: [
    {
      id: 'intro',
      type: 'text-image',
      content: {
        title: '',
        paragraphs: [
          "Buying a home comes with a lot of questions, and most people don't start out knowing exactly what to do or when to do it. You don't need to have everything figured out before reaching out.",
          'This page is here to help you get oriented.',
        ],
      },
    },
    {
      id: 'what-matters-first',
      type: 'features',
      content: {
        title: "Here's What Matters First",
        subtitle: 'Before listings or showings, a few foundational pieces make everything else easier.',
        items: [
          {
            title: 'Credit',
            description: 'Understanding where your credit stands helps shape realistic options and next steps.',
          },
          {
            title: 'Budget',
            description: 'A comfortable payment matters more than a maximum approval number.',
          },
          {
            title: 'Lender',
            description: 'The right lender can make a big difference in timing, confidence, and outcomes.',
          },
          {
            title: 'Timeline',
            description: 'Knowing whether you\'re thinking weeks, months, or longer changes the strategy.',
          },
        ],
      },
    },
    {
      id: 'note',
      type: 'text-image',
      content: {
        title: '',
        paragraphs: [
          "You don't need all of this settled to start. These are simply the pieces we'll help you think through.",
        ],
      },
    },
    {
      id: 'first-conversation',
      type: 'features',
      content: {
        title: 'What We Can Do in a First Conversation',
        subtitle: 'The first conversation is not about committing to anything.',
        items: [
          {
            title: 'Talk Through Questions',
            description: 'Talk through your questions and concerns.',
          },
          {
            title: 'Understand Your Options',
            description: 'Understand what buying could look like for you.',
          },
          {
            title: 'Clarify Next Steps',
            description: 'Clarify what makes sense now and what can wait.',
          },
        ],
      },
    },
    {
      id: 'reassurance',
      type: 'text-image',
      content: {
        title: '',
        paragraphs: [
          'Many people feel more at ease after this conversation, even if they decide not to move forward right away.',
        ],
      },
    },
    {
      id: 'cta',
      type: 'cta-banner',
      content: {
        title: "When You're Ready",
        subtitle: "If you'd like to talk things through, we're here.",
        cta: {
          label: 'Start a Conversation',
          href: '/contact',
          variant: 'primary',
        },
        noPressureMessage: "We'll listen first, share perspective, and help you decide what feels right for you. No pressure. No obligation.",
      },
    },
  ],
};
