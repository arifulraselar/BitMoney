import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 86.6"
      aria-label="Bitmoney.mx Logo"
      {...props}
    >
      <g>
        {/* Top Face */}
        <path d="M50 0 L100 25 L50 43.3 L0 25 Z" fill="#E6007E" />
        {/* Left Face */}
        <path d="M50 43.3 L0 25 L0 64.95 L50 86.6 Z" fill="#C4006B" />
        {/* Right Face */}
        <path d="M50 43.3 L100 25 L100 64.95 L50 86.6 Z" fill="#A30058" />
      </g>
    </svg>
  );
}
