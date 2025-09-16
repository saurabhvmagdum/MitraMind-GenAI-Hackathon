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
      <path d="M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z" />
      <path d="M12 6v2" />
      <path d="M12 16v2" />
      <path d="M16.5 8.5l-1.42 1.42" />
      <path d="M8.92 15.08l-1.42 1.42" />
      <path d="M20 12h-2" />
      <path d="M6 12H4" />
      <path d="M16.5 15.5l-1.42-1.42" />
      <path d="M8.92 8.92l-1.42-1.42" />
    </svg>
  );
}
