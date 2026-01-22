// Buy page content configuration
import { PageContent } from '@/types/content';

export const buyContent: PageContent = {
  slug: 'buy',
  seo: {
    title: 'Buy a Home in Wichita | Pechin Group ICT',
    description: 'Buying a home without feeling rushed. Clear guidance for first-time and experienced buyers in Wichita and surrounding areas.',
  },
  hero: {
    headline: 'Buying Without Feeling Rushed',
    subheadline: 'Buying a home comes with a lot of decisions, many of them happening before you ever write an offer. Our role is to help you understand those decisions clearly, so nothing feels rushed or confusing.',
    backgroundImage: '/images/Suburban-Street-With-Home.jpeg',
  },
  sections: [
    {
      id: 'intro',
      type: 'text-image',
      content: {
        title: '',
        paragraphs: [
          'Whether you are buying your first home or your fifth, we focus on preparation, communication, and steady guidance. You stay in control of the timeline and the decisions.',
        ],
      },
    },
    {
      id: 'what-we-help-decide',
      type: 'features',
      content: {
        title: "What We'll Help You Decide",
        subtitle: 'Every buyer\'s situation is different, but these are the areas where clarity matters most.',
        items: [
          {
            title: 'Budget Reality',
            description: 'What a comfortable payment looks like, not just what you qualify for, and how taxes, insurance, and maintenance factor in.',
          },
          {
            title: 'Timing',
            description: 'When it makes sense to act now, when waiting may be better, and how market conditions affect both options.',
          },
          {
            title: 'Tradeoffs',
            description: 'Location versus space, condition versus price, and how to prioritize what matters most to you.',
          },
          {
            title: 'Inspections & Risk',
            description: 'What inspections really tell you, how to interpret findings, and when issues are negotiable versus deal-breaking.',
          },
        ],
      },
    },
    {
      id: 'buyer-plan',
      type: 'process-steps',
      content: {
        title: 'The Buyer Plan',
        subtitle: 'We use a structured approach to reduce surprises and stress.',
        steps: [
          {
            number: 1,
            title: 'Preparation',
            description: 'We help you get clear on financing, expectations, and must-haves before showings begin.',
          },
          {
            number: 2,
            title: 'Search & Evaluation',
            description: 'We look at homes through a practical lens, comparing options, spotting potential concerns, and answering questions as they come up.',
          },
          {
            number: 3,
            title: 'Offer Strategy',
            description: 'We walk through pricing, terms, and negotiation options so you understand the risks and advantages of each approach.',
          },
          {
            number: 4,
            title: 'Inspections & Negotiation',
            description: 'We help you interpret inspection results and negotiate thoughtfully, keeping your long-term interests in mind.',
          },
          {
            number: 5,
            title: 'Closing',
            description: 'We stay engaged through closing to make sure deadlines are met and nothing slips through the cracks.',
          },
        ],
      },
    },
    {
      id: 'common-questions',
      type: 'faq',
      content: {
        title: 'Common Questions We Hear',
        items: [
          {
            question: 'Is this the right time to buy?',
            answer: 'That depends on your goals, finances, and comfort level. We help you think through the factors, not push a yes or no.',
          },
          {
            question: "What if the home doesn't appraise?",
            answer: 'We explain appraisal gaps, your options if one occurs, and how to plan for that possibility upfront.',
          },
          {
            question: 'How much should I worry about inspection issues?',
            answer: 'Some findings are routine, others matter more. We help you understand the difference.',
          },
          {
            question: 'What is earnest money, and is it at risk?',
            answer: 'We explain how earnest money works, when it\'s protected, and how contingencies apply.',
          },
          {
            question: 'How long does the process usually take?',
            answer: 'We outline realistic timelines from offer to closing, so you know what to expect.',
          },
        ],
      },
    },
    {
      id: 'proof-strip',
      type: 'proof-strip',
      content: [
        { quote: 'Every question was answered with patience and clarity.' },
        { quote: 'They walked me through each step and made it stress free.' },
        { quote: 'Great communication and honest guidance throughout the process.' },
      ],
    },
    {
      id: 'cta',
      type: 'cta-banner',
      content: {
        title: 'Talk Through Your Plan',
        subtitle: "If you're thinking about buying, the first step is a conversation.",
        cta: {
          label: 'Talk Through Your Plan',
          href: '/contact',
          variant: 'primary',
        },
        noPressureMessage: 'No obligation. No pressure. Just clear guidance.',
      },
    },
  ],
  proofQuotes: [
    { quote: 'Every question was answered with patience and clarity.', category: 'buying' },
    { quote: 'They walked me through each step and made it stress free.', category: 'buying' },
    { quote: 'Great communication and honest guidance throughout the process.', category: 'buying' },
  ],
};
