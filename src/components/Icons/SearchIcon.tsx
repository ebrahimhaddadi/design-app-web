import React from 'react';

const SearchIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="20" 
    height="20" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    {...props}
  >
    <defs>
      <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#89f7fe', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#66a6ff', stopOpacity: 1 }} />
      </linearGradient>
      <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#c3aed6', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#d6aed6', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <circle cx="11" cy="11" r="8" stroke="url(#grad1)" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="url(#grad2)" />
  </svg>
);

export default SearchIcon;
