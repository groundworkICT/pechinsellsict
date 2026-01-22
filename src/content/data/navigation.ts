// Navigation configuration

export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

export const primaryNavigation: NavItem[] = [
  { label: 'Buy', href: '/buy' },
  { label: 'Sell', href: '/sell' },
  { label: 'Invest', href: '/invest' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const utilityNavigation: NavItem[] = [
  { label: 'Start Here', href: '/start-here' },
];

export const footerNavigation = {
  services: [
    { label: 'Buying a Home', href: '/buy' },
    { label: 'Selling a Home', href: '/sell' },
    { label: 'Investing', href: '/invest' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Reviews', href: '/reviews' },
    { label: 'Contact', href: '/contact' },
  ],
  resources: [
    { label: 'Start Here', href: '/start-here' },
  ],
};
