import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      aria-label="BitMoney Logo"
      {...props}
    >
      <path fill="none" d="M0 0h256v256H0z" />
      <path
        fill="currentColor"
        d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24Zm-8 148a12 12 0 0 1-24 0v-4h-8a12 12 0 0 1 0-24h8v-40h-8a12 12 0 0 1 0-24h8V76a12 12 0 0 1 24 0v4h16a36 36 0 0 1 0 72h-16v40Zm0-88h16a12 12 0 0 0 0-24h-16Z"
      />
    </svg>
  );
}
