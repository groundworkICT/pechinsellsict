// Content type definitions for Pechin Group ICT website

export type ReviewCategory = 'buying' | 'selling' | 'investing' | 'relocation';

export interface CTA {
  label: string;
  href: string;
  variant: 'primary' | 'secondary' | 'outline';
  noPressure?: boolean;
}

export interface HeroSection {
  eyebrow?: string;
  headline: string;
  subheadline?: string;
  backgroundImage: string;
  ctaPrimary?: CTA;
  ctaSecondary?: CTA;
}

export interface ProofQuote {
  quote: string;
  author?: string;
  context?: string;
  category?: ReviewCategory;
}

export interface ProcessStep {
  number: number;
  title: string;
  description: string;
}

export interface FeatureItem {
  icon?: string;
  title: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TextImageContent {
  title: string;
  subtitle?: string;
  paragraphs: string[];
  image?: string;
  imageAlt?: string;
  imagePosition?: 'left' | 'right';
  cta?: CTA;
}

export interface FeaturesContent {
  title: string;
  subtitle?: string;
  items: FeatureItem[];
}

export interface ProcessContent {
  title: string;
  subtitle?: string;
  steps: ProcessStep[];
}

export interface TestimonialsContent {
  title: string;
  subtitle?: string;
  quotes: ProofQuote[];
}

export interface FAQContent {
  title: string;
  subtitle?: string;
  items: FAQItem[];
}

export interface CTABannerContent {
  title: string;
  subtitle?: string;
  cta: CTA;
  noPressureMessage?: string;
}

export interface PathChooserItem {
  title: string;
  description: string;
  href: string;
  icon?: string;
}

export interface PathChooserContent {
  title: string;
  subtitle?: string;
  items: PathChooserItem[];
}

export interface ListingPlaceholderContent {
  title: string;
  subtitle?: string;
  message: string;
}

export interface ContentSection {
  id: string;
  type:
    | 'text-image'
    | 'features'
    | 'testimonials'
    | 'cta-banner'
    | 'faq'
    | 'process-steps'
    | 'listing-placeholder'
    | 'path-chooser'
    | 'proof-strip';
  content:
    | TextImageContent
    | FeaturesContent
    | ProcessContent
    | TestimonialsContent
    | FAQContent
    | CTABannerContent
    | PathChooserContent
    | ListingPlaceholderContent
    | ProofQuote[];
}

export interface SEOMetadata {
  title: string;
  description: string;
  ogImage?: string;
  canonical?: string;
}

export interface PageContent {
  slug: string;
  seo: SEOMetadata;
  hero: HeroSection;
  sections: ContentSection[];
  proofQuotes?: ProofQuote[];
}

export interface Review {
  id: string;
  name?: string;
  category: ReviewCategory;
  quote: string;
  fullReview?: string;
  rating?: number;
  date?: string;
  source?: string;
}
