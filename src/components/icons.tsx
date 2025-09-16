import * as React from 'react';

export const FrisbeeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <ellipse cx="12" cy="12" rx="10" ry="4" />
    <ellipse cx="12" cy="12" rx="4" ry="1.5" />
  </svg>
);

export const HandshakeIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        {...props}
    >
        <path d="m11 17 2 2a1 1 0 1 0 3-3"/>
        <path d="m14 14 2.5 2.5"/>
        <path d="M14 10.5c7.6-1.1 7.6-9.6 0-8.5-3.8.6-3.8 4.2 0 4.7"/>
        <path d="M10.5 14c-7.6 1.1-7.6 9.6 0 8.5 3.8-.6 3.8-4.2 0-4.7"/>
        <path d="M4 12c-1.8-1.8 0-4 0-4s2.2-2.2 4 0"/>
        <path d="M12 4c1.8 1.8 0 4 0 4s-2.2 2.2-4 0"/>
    </svg>
);