import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 450 100"
      aria-label="BitMoney Logo"
      {...props}
    >
      <g fill="currentColor">
        <path d="M50 0 L93.3 25 v50 L50 100 L6.7 75 v-50 Z M50 88 L84.5 68 V32 L50 12 L15.5 32 v36 Z" />
        <path d="M26.85 36.35h14.2v4.8h-14.2zM26.85 58.85h14.2v4.8h-14.2zM41.05 48.05h14.2v4.8h-14.2z" />
        <text
          x="120"
          y="70"
          fontFamily="Poppins, sans-serif"
          fontSize="48"
          fontWeight="bold"
        >
          bitmoney
          <tspan fontSize="36">.mx</tspan>
        </text>
      </g>
    </svg>
  );
}
