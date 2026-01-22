// About page content configuration
import { PageContent } from '@/types/content';

export const aboutContent: PageContent = {
  slug: 'about',
  seo: {
    title: 'About Pechin Group ICT | Wichita Real Estate Team',
    description: 'Meet Asa and Brittanie Pechin, a husband-and-wife real estate team in Wichita. Clarity, preparation, and follow-through.',
  },
  hero: {
    headline: 'About Pechin Group ICT',
    backgroundImage: '/images/Pechin-Couple-House.jpg',
  },
  sections: [
    {
      id: 'who-we-are',
      type: 'text-image',
      content: {
        title: '',
        paragraphs: [
          'We are Asa and Brittanie Pechin, a husband-and-wife real estate team with Pechin Group ICT at Heritage 1st Realty. We work with buyers, sellers, and investors across Wichita and the surrounding communities.',
          'Our approach is built on clarity, preparation, and follow-through. We take the time to understand each client\'s situation, explain options in plain language, and guide decisions thoughtfully. Whether a transaction is straightforward or complex, our focus stays the same: clear communication, steady advocacy, and a process that feels organized rather than overwhelming.',
          'We believe good real estate outcomes come from patience, honest feedback, and doing the details well. Our goal is not just to close transactions, but to help people feel confident about the decisions they\'re making.',
        ],
        image: '/images/team/pechin-team.jpg',
        imageAlt: 'Asa and Brittanie Pechin',
        imagePosition: 'right',
      },
    },
    {
      id: 'what-to-expect',
      type: 'features',
      content: {
        title: 'What You Can Expect From Us',
        items: [
          {
            title: 'Patient, Clear Explanations',
            description: 'We take time to make sure you understand every step.',
          },
          {
            title: 'Fast, Responsive Communication',
            description: 'We respond quickly and keep you informed.',
          },
          {
            title: 'On-Time, Organized Process',
            description: 'We manage deadlines and details carefully.',
          },
          {
            title: 'Honest Feedback',
            description: 'We give research-driven guidance, even when it\'s not what you expect.',
          },
          {
            title: 'Strong Follow-Through',
            description: 'We stay engaged from start to finish.',
          },
        ],
      },
    },
    {
      id: 'why-we-do-this',
      type: 'text-image',
      content: {
        title: 'Why We Do This',
        paragraphs: [
          'We enjoy helping people navigate important transitions with clarity and confidence, and doing so in a way that respects their goals, timeline, and comfort level.',
        ],
      },
    },
    {
      id: 'proof-strip',
      type: 'proof-strip',
      content: [
        { quote: 'They explained everything clearly and answered every question with patience.' },
        { quote: 'Professional, organized, and strong follow-through throughout the process.' },
      ],
    },
  ],
  proofQuotes: [
    { quote: 'They explained everything clearly and answered every question with patience.' },
    { quote: 'Professional, organized, and strong follow-through throughout the process.' },
  ],
};
