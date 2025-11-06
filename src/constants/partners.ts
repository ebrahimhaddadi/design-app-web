export type Partner = {
  id: number;
  name: string;
  logo: string; // URL to the logo image (SVG preferred)
  href: string; // Link to the partner's website
};

export const partnersData: Partner[] = [
  { id: 1, name: 'Aylien', logo: 'https://cdn.worldvectorlogo.com/logos/aylien.svg', href: '#' },
  { id: 2, name: 'Partner Two', logo: '/logos/partner2.svg', href: '#' },
  { id: 3, name: 'Partner Three', logo: '/logos/partner3.svg', href: '#' },
  { id: 4, name: 'Partner Four', logo: '/logos/partner4.svg', href: '#' },
  { id: 5, name: 'Partner Five', logo: '/logos/partner5.svg', href: '#' },
  { id: 6, name: 'Orbit', logo: 'https://cdn.worldvectorlogo.com/logos/orbit-2.svg', href: '#' },
  { id: 7, name: 'Partner Seven', logo: '/logos/partner7.svg', href: '#' },
  { id: 8, name: 'Partner Eight', logo: '/logos/partner8.svg', href: '#' },
];
