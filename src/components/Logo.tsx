import React from "react";
import { cn } from "../lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={cn("w-full h-full", className)}
    >
      {/* Stylized 'A' */}
      <path 
        d="M20 85L50 15L65 50" 
        stroke="currentColor" 
        strokeWidth="12" 
        strokeLinecap="square" 
        strokeLinejoin="miter"
      />
      <path 
        d="M60 85L70 65" 
        stroke="currentColor" 
        strokeWidth="12" 
        strokeLinecap="square"
      />
      
      {/* Upward Arrow / Vantage Element */}
      <path 
        d="M35 60L85 30L75 55" 
        stroke="#D97706" /* Copper/Amber */
        strokeWidth="10" 
        strokeLinecap="square" 
        strokeLinejoin="miter"
        className="drop-shadow-[2px_2px_0_rgba(0,0,0,0.2)]"
      />
      <path 
        d="M85 30L85 45" 
        stroke="#D97706" 
        strokeWidth="10" 
        strokeLinecap="square"
      />
    </svg>
  );
}
