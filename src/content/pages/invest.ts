// Invest page content configuration
import { PageContent } from '@/types/content';

export const investContent: PageContent = {
  slug: 'invest',
  seo: {
    title: 'Investment & Commercial Real Estate | Pechin Group ICT',
    description: 'Investment property and commercial real estate support in Wichita. Deal evaluation, risk analysis, and problem-solving for investors.',
  },
  hero: {
    headline: 'Investment Property & Commercial Support',
    subheadline: 'Investment and commercial real estate decisions are different from buying or selling a personal home. The stakes are higher, the variables are layered, and the numbers matter.',
    backgroundImage: '/images/Monopoly-Houses.jpeg',
  },
  sections: [
    {
      id: 'intro',
      type: 'text-image',
      content: {
        title: '',
        paragraphs: [
          'Our role is to help you evaluate opportunities clearly, identify risks early, and make decisions that align with your goals, not just the deal in front of you.',
        ],
      },
    },
    {
      id: 'how-we-help',
      type: 'features',
      content: {
        title: 'How We Help Investors',
        subtitle: 'We approach investment and commercial deals with a focus on analysis and practicality.',
        items: [
          {
            title: 'Deal Evaluation',
            description: 'We help you assess whether a property makes sense based on price, condition, and local market dynamics.',
          },
          {
            title: 'Rent & Income Assumptions',
            description: 'We review rent expectations, vacancy considerations, and operating assumptions so projections are grounded in reality.',
          },
          {
            title: 'Exit Scenarios',
            description: 'We discuss how different exit paths affect risk, timing, and potential returns.',
          },
          {
            title: 'Risk Flags',
            description: 'We identify issues that deserve closer attention, from condition concerns to lease terms or market exposure.',
          },
        ],
      },
    },
    {
      id: 'tough-deals',
      type: 'text-image',
      content: {
        title: 'Tough Deals Made Easier',
        paragraphs: [
          'Not every deal is straightforward. Some require patience, creativity, and problem-solving.',
          'We have helped clients navigate transactions with unique circumstances, competing interests, or unexpected obstacles. Our focus is on finding workable solutions, communicating clearly, and keeping the process moving without losing sight of the numbers.',
        ],
      },
    },
    {
      id: 'commercial',
      type: 'features',
      content: {
        title: 'Commercial & Lease Experience',
        subtitle: 'In addition to residential investing, we have experience helping clients secure commercial and lease spaces for growing businesses.',
        items: [
          {
            title: 'First Commercial Leases',
            description: 'Guidance for businesses securing their first commercial space.',
          },
          {
            title: 'Office & Workspace',
            description: 'Office and workspace transactions.',
          },
          {
            title: 'Mixed-Use Properties',
            description: 'Properties with mixed-use or non-standard requirements.',
          },
        ],
      },
    },
    {
      id: 'commercial-note',
      type: 'text-image',
      content: {
        title: '',
        paragraphs: [
          'Our goal is to help you understand the terms, obligations, and long-term implications before you commit.',
        ],
      },
    },
    {
      id: 'proof-strip',
      type: 'proof-strip',
      content: [
        { quote: 'He made a tough deal as easy as possible on my end.' },
        { quote: 'Outside-the-box thinking and clear communication.' },
        { quote: 'Knowledgeable, patient, and solutions-focused.' },
      ],
    },
    {
      id: 'cta',
      type: 'cta-banner',
      content: {
        title: "Bring the Deal, We'll Help You Think It Through",
        subtitle: 'If you are evaluating an investment or commercial opportunity, the first step is a conversation.',
        cta: {
          label: 'Bring the Deal',
          href: '/contact',
          variant: 'primary',
        },
        noPressureMessage: 'No pressure. No obligation. Just clear analysis.',
      },
    },
  ],
  proofQuotes: [
    { quote: 'He made a tough deal as easy as possible on my end.', category: 'investing' },
    { quote: 'Outside-the-box thinking and clear communication.', category: 'investing' },
    { quote: 'Knowledgeable, patient, and solutions-focused.', category: 'investing' },
  ],
};
