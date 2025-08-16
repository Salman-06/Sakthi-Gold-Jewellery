import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 250 40"
      width="250"
      height="40"
      {...props}
    >
      <path d="M20 5 L5 20 L20 35 L35 20 Z" fill="currentColor" fillOpacity="0.7" />
      <path d="M20 5 L5 20 L20 35" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <path d="M20 5 L35 20 L20 35" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <text 
        x="45" 
        y="28" 
        fontFamily="Mrs Saint Delafield, cursive" 
        fontSize="28" 
        fill="currentColor"
      >
        Shakthi Gold Jewellery
      </text>
    </svg>
  );
}