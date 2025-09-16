import * as React from 'react';

export function Logo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width="40"
      height="40"
      {...props}
    >
      <g transform="translate(0, -5)">
        <path d="M 20 95 L 80 95 L 75 80 L 25 80 Z" fill="hsl(var(--accent))" />
        <rect x="45" y="80" width="10" height="15" fill="hsl(var(--accent))" />

        <ellipse cx="50" cy="50" rx="40" ry="15" fill="hsl(var(--primary))" />
        <ellipse cx="50" cy="50" rx="20" ry="7" fill="hsl(var(--primary-foreground))" />
        
        <path d="M 10 50 Q 20 30 50 30 T 90 50" stroke="hsl(var(--primary))" strokeWidth="3" fill="none" strokeDasharray="5, 5" opacity="0.7">
            <animate attributeName="stroke-dashoffset" from="0" to="20" dur="1s" repeatCount="indefinite" />
        </path>
      </g>
    </svg>
  );
}
