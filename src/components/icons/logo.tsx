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
        <path d="M50 0 L100 25 L50 50 L0 25 Z" fill="#e0107f" />
        {/* Right Face */}
        <path d="M100 25 L100 75 L50 100 L50 50 Z" fill="#d0006f" />
        {/* Left Face */}
        <path d="M50 50 L50 100 L0 75 L0 25 Z" fill="#c0006f" />
      </g>
    </svg>
  );
}
