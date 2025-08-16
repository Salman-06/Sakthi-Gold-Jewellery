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
      <text 
        x="5" 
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
