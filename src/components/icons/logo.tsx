import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      aria-label="Bitmoney.mx Logo"
      {...props}
    >
      <g fill="currentColor">
        <path d="M50 0L93.3 25V75L50 100L6.7 75V25L50 0Z" />
        <path d="M50 15L20 32.5V67.5L50 85L80 67.5V32.5L50 15Z" fill="white" />
        <path d="M50 22L30 34V66L50 78L70 66V34L50 22Z" fill="currentColor" />
        <path d="M50 38L40 44V56L50 62L60 56V44L50 38Z" fill="white" />
      </g>
    </svg>
  );
}
