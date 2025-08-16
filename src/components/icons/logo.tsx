import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2L2 7l10 5 10-5-10-5z" fill="currentColor" fillOpacity="0.2" />
      <path d="M2 7l10 5v10L2 17V7z" fill="currentColor" fillOpacity="0.5" />
      <path d="M12 12l10 5v-5l-10-5v5z" fill="currentColor" fillOpacity="0.3" />
      <path d="M22 7l-10 5v10l10-5V7z" fill="currentColor" fillOpacity="0.8" />
      <path d="M12 22L2 17" />
      <path d="M22 17L12 22" />
      <path d="M12 12v10" />
      <path d="M2 7l10 5" />
      <path d="M22 7l-10 5" />
      <path d="M12 2v10" />
    </svg>
  );
}
