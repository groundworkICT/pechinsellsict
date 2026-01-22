// Home page content configuration
import { PageContent } from '@/types/content';

export const homeContent: PageContent = {
  slug: 'home',
  seo: {
    title: 'Pechin Group ICT | Wichita Real Estate',
    description: 'Real estate decisions, made with clarity and care. Buy, sell, or invest in Wichita with clear guidance, strong advocacy, and no pressure.',
  },
  hero: {
    headline: 'Real estate decisions, made with clarity and care.',
    subheadline: "If you're here, you're likely deciding whether buying, selling, or investing makes sense, and who you can trust to guide you through it. Our role is to help you understand your options and move forward only when it feels right.",
    backgroundImage: '/images/Wichita-Keeper-of-the-Plains.jpeg',
    ctaPrimary: {
      label: 'Start a Conversation',
      href: '/contact',
      variant: 'primary',
    },
    ctaSecondary: {
      label: 'Start Here',
      href: '/start-here',
      variant: 'outline',
    },
  },
  sections: [
    {
      id: 'what-you-can-expect',
      type: 'features',
      content: {
        title: 'What You Can Expect',
        subtitle: 'Clients consistently tell us these three things mattered most to them.',
        items: [
          {
            title: 'Clear Guidance',
            description: 'We explain each step in plain language and make sure you understand your options before decisions are made.',
          },
          {
            title: 'Strong Advocacy',
            description: 'We do the research, give honest feedback, and represent your interests, even when that means slowing things down.',
          },
          {
            title: 'No Pressure',
            description: 'You control the pace. Our job is to advise and support, not rush or sell.',
          },
        ],
      },
    },
    {
      id: 'how-we-work',
      type: 'process-steps',
      content: {
        title: 'How We Work',
        subtitle: 'Good outcomes usually follow a thoughtful, structured approach.',
        steps: [
          {
            number: 1,
            title: 'Understand Your Situation',
            description: 'We start by listening to your goals, timeline, and constraints.',
          },
          {
            number: 2,
            title: 'Build a Plan',
            description: 'We help you think through financing, timing, market conditions, and tradeoffs.',
          },
          {
            number: 3,
            title: 'Execute With Care',
            description: 'From negotiations to inspections, we handle details carefully and communicate clearly.',
          },
          {
            number: 4,
            title: 'Close With Confidence',
            description: 'We stay engaged through closing to make sure nothing gets overlooked.',
          },
        ],
      },
    },
    {
      id: 'what-clients-say',
      type: 'testimonials',
      content: {
        title: 'What Clients Say',
        subtitle: 'Here are a few things we hear most often.',
        quotes: [
          { quote: 'They walked me through each step and made the process stress free.' },
          { quote: 'Every question was answered with patience and clarity.' },
          { quote: 'Honest opinions, strong communication, and great follow-through.' },
          { quote: 'They made a tough deal feel easy on my end.' },
        ],
      },
    },
    {
      id: 'choose-your-path',
      type: 'path-chooser',
      content: {
        title: 'Choose Your Path',
        items: [
          {
            title: 'Buying a Home',
            description: 'Clear guidance for first-time and experienced buyers.',
            href: '/buy',
          },
          {
            title: 'Selling a Home',
            description: 'Thoughtful pricing, communication, and strategy.',
            href: '/sell',
          },
          {
            title: 'Investing & Commercial',
            description: 'Support evaluating opportunities and navigating complex deals.',
            href: '/invest',
          },
        ],
      },
    },
    {
      id: 'listings-search',
      type: 'listing-placeholder',
      content: {
        title: 'Listings & Market Search',
        subtitle: "If you'd like to explore what's currently available, you can browse listings and market data below at your own pace.",
        message: 'Listing search coming soon. In the meantime, reach out and we can send you current options that match your criteria.',
      },
    },
    {
      id: 'what-happens-next',
      type: 'process-steps',
      content: {
        title: 'What Happens When You Reach Out',
        subtitle: "Reaching out doesn't commit you to anything.",
        steps: [
          {
            number: 1,
            title: 'We Talk',
            description: 'We talk through your goals and questions.',
          },
          {
            number: 2,
            title: 'We Share Perspective',
            description: 'We share perspective and options.',
          },
          {
            number: 3,
            title: 'You Decide',
            description: 'You decide whether working together feels right.',
          },
        ],
      },
    },
    {
      id: 'about-team',
      type: 'text-image',
      content: {
        title: 'About the Team',
        paragraphs: [
          'We are Asa and Brittanie Pechin, a husband-and-wife real estate team with Pechin Group ICT at Heritage 1st Realty. We work with buyers, sellers, and investors across Wichita and the surrounding communities.',
          'Our approach is simple: listen carefully, communicate clearly, and advocate for our clients at every stage.',
        ],
        cta: {
          label: 'Learn More About Us',
          href: '/about',
          variant: 'outline',
        },
      },
    },
    {
      id: 'final-cta',
      type: 'cta-banner',
      content: {
        title: "Let's talk it through.",
        subtitle: "If you're considering a move or just want clarity on your options, we're happy to have a conversation, without pressure or obligation.",
        cta: {
          label: 'Start a Conversation',
          href: '/contact',
          variant: 'primary',
        },
        noPressureMessage: 'No obligation. No rushed decisions.',
      },
    },
  ],
};
