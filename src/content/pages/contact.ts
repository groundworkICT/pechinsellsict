// Contact page content configuration
import { PageContent } from '@/types/content';

export const contactContent: PageContent = {
  slug: 'contact',
  seo: {
    title: 'Contact Us | Pechin Group ICT',
    description: 'Get in touch with Pechin Group ICT. No pressure, no obligation. Just a conversation about your real estate goals.',
  },
  hero: {
    headline: "Let's Talk It Through",
    subheadline: "If you're considering buying, selling, investing, or relocating, the first step is simply a conversation. Reaching out does not commit you to anything.",
    backgroundImage: '/images/Wichita-Riverfront-Drone-Shot.jpeg',
  },
  sections: [
    {
      id: 'intro',
      type: 'text-image',
      content: {
        title: '',
        paragraphs: [
          'Our goal is to help you understand your options and decide what makes sense for you.',
        ],
      },
    },
    {
      id: 'what-happens',
      type: 'process-steps',
      content: {
        title: 'What Happens After You Reach Out',
        subtitle: "Here's exactly what to expect.",
        steps: [
          {
            number: 1,
            title: 'We Listen',
            description: 'We start by learning about your goals, questions, and timeline.',
          },
          {
            number: 2,
            title: 'We Share Perspective',
            description: 'We talk through options, tradeoffs, and what the process could look like for your situation.',
          },
          {
            number: 3,
            title: 'You Decide',
            description: 'You choose whether to move forward, pause, or take no next step at all.',
          },
        ],
      },
    },
    {
      id: 'what-will-not-happen',
      type: 'features',
      content: {
        title: 'What Will NOT Happen',
        items: [
          {
            title: 'No Pressure',
            description: 'You will not be pressured to make a decision.',
          },
          {
            title: 'No Spam',
            description: 'You will not be signed up for unwanted emails or messages.',
          },
          {
            title: 'No Obligation',
            description: 'You will not be obligated to move forward.',
          },
        ],
      },
    },
    {
      id: 'no-pressure-note',
      type: 'text-image',
      content: {
        title: '',
        paragraphs: [
          'This conversation is about clarity, not commitment.',
        ],
      },
    },
    {
      id: 'response-time',
      type: 'text-image',
      content: {
        title: 'Response Time',
        paragraphs: [
          'We value clear and timely communication.',
          'We usually respond the same day. If we\'re in appointments or showings, we\'ll follow up as soon as we\'re available.',
        ],
      },
    },
    {
      id: 'final-note',
      type: 'text-image',
      content: {
        title: 'A Final Note',
        paragraphs: [
          "It's okay to take your time. Whether you're ready to act now or just gathering information, we're here to help you think it through.",
        ],
      },
    },
  ],
};
