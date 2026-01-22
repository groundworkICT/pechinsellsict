// Reviews page content configuration
import { PageContent } from '@/types/content';

export const reviewsContent: PageContent = {
  slug: 'reviews',
  seo: {
    title: 'Client Reviews | Pechin Group ICT',
    description: 'Read what buyers, sellers, and investors say about working with Pechin Group ICT in Wichita.',
  },
  hero: {
    headline: 'Client Experiences',
    subheadline: 'Choosing a real estate agent is about trust, communication, and how the process feels along the way. Below are experiences shared by buyers, sellers, investors, and relocating clients who have worked with Pechin Group ICT.',
    backgroundImage: '/images/Pechin-Couple-Kitchen.jpg',
  },
  sections: [
    {
      id: 'highlight-quotes',
      type: 'testimonials',
      content: {
        title: 'What Clients Say Most Often',
        subtitle: 'These are themes we hear again and again.',
        quotes: [
          { quote: 'They walked me through each step and made the process stress free.' },
          { quote: 'Every question was answered with patience and clarity.' },
          { quote: 'Honest feedback, strong communication, and great follow-through.' },
          { quote: 'They made a tough deal feel easy on my end.' },
        ],
      },
    },
    {
      id: 'reviews-note',
      type: 'text-image',
      content: {
        title: 'A Note on Reviews',
        paragraphs: [
          'Every transaction is different. Our goal is to provide clear guidance, honest feedback, and consistent communication so clients can make confident decisions, regardless of outcome or timeline.',
        ],
      },
    },
    {
      id: 'cta',
      type: 'cta-banner',
      content: {
        title: 'Ready to Talk It Through?',
        subtitle: "If you're considering buying, selling, investing, or relocating, we're happy to talk through your situation and answer questions.",
        cta: {
          label: 'Start a Conversation',
          href: '/contact',
          variant: 'primary',
        },
        noPressureMessage: 'No obligation. No pressure.',
      },
    },
  ],
};
