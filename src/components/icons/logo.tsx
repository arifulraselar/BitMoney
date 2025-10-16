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
        <path d="M50 0 L0 25 V75 L50 100 L100 75 V25 Z" fill="#d0006f" />
        <path d="M50 0 L100 25 L50 50 L0 25 Z" fill="#e0107f" />
        <path d="M0 25 L50 50 V100 L0 75 Z" fill="#c0006f" />
        <path d="M100 25 L50 50 V100 L100 75 Z" fill="#d0006f" />
      </g>
    </svg>
  );
}
