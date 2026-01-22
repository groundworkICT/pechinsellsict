// Reviews and testimonials data
import { Review, ProofQuote } from '@/types/content';

export const reviews: Review[] = [
  // Buying reviews
  {
    id: 'buy-1',
    category: 'buying',
    quote: 'They walked me through each step and made the process stress free.',
    source: 'Google',
  },
  {
    id: 'buy-2',
    category: 'buying',
    quote: 'Every question was answered with patience and clarity.',
    source: 'Google',
  },
  {
    id: 'buy-3',
    category: 'buying',
    quote: 'Made our first home buying experience easy and stress free.',
    source: 'Google',
  },

  // Selling reviews
  {
    id: 'sell-1',
    category: 'selling',
    quote: 'Our home sold in a good amount of time.',
    source: 'Google',
  },
  {
    id: 'sell-2',
    category: 'selling',
    quote: 'They went above and beyond to resolve issues.',
    source: 'Google',
  },
  {
    id: 'sell-3',
    category: 'selling',
    quote: 'Strong communication and follow-through throughout the process.',
    source: 'Google',
  },

  // Investing reviews
  {
    id: 'invest-1',
    category: 'investing',
    quote: 'He helped me land an investment property and made a tough deal easy.',
    source: 'Google',
  },
  {
    id: 'invest-2',
    category: 'investing',
    quote: 'Outside-the-box thinking and clear communication throughout.',
    source: 'Google',
  },
  {
    id: 'invest-3',
    category: 'investing',
    quote: 'They made a tough deal feel easy on my end.',
    source: 'Google',
  },

  // Relocation reviews
  {
    id: 'relocation-1',
    category: 'relocation',
    quote: 'They helped us relocate smoothly and answered all our questions.',
    source: 'Google',
  },
  {
    id: 'relocation-2',
    category: 'relocation',
    quote: 'Made a stressful move feel manageable and organized.',
    source: 'Google',
  },
];

// Highlighted quotes for homepage and proof strips
export const highlightQuotes: ProofQuote[] = [
  {
    quote: 'They walked me through each step and made the process stress free.',
    category: 'buying',
  },
  {
    quote: 'Every question was answered with patience and clarity.',
    category: 'buying',
  },
  {
    quote: 'Honest opinions, strong communication, and great follow-through.',
    category: 'selling',
  },
  {
    quote: 'They made a tough deal feel easy on my end.',
    category: 'investing',
  },
];

// Category-specific proof quotes for each page
export const buyerQuotes: ProofQuote[] = [
  { quote: 'Every question was answered with patience and clarity.' },
  { quote: 'They walked me through each step and made it stress free.' },
  { quote: 'Great communication and honest guidance throughout the process.' },
];

export const sellerQuotes: ProofQuote[] = [
  { quote: 'Our home sold in a good amount of time.' },
  { quote: 'They went above and beyond to resolve issues.' },
  { quote: 'Strong communication and follow-through throughout the process.' },
];

export const investorQuotes: ProofQuote[] = [
  { quote: 'He made a tough deal as easy as possible on my end.' },
  { quote: 'Outside-the-box thinking and clear communication.' },
  { quote: 'Knowledgeable, patient, and solutions-focused.' },
];
