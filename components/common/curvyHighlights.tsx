import React, { ReactNode } from "react";

type CurvyHighlightProps = {
  children: ReactNode;
  className?: string;
};

const CurvyHighlight = ({ children, className = "" }: CurvyHighlightProps) => {
  return (
    <span className={`relative inline-block ${className}`}>
      {/* Text Layer */}
      <span className="relative z-10 text-white font-semibold px-3 py-1">
        {children}
      </span>

      {/* Curvy Background SVG */}
      <svg
        className="absolute left-0 top-0 w-full h-full -z-0"
        viewBox="0 0 200 60"
        preserveAspectRatio="none"
      >
        <path
          d="M0,30 Q10,0 30,0 L170,0 Q190,0 200,30 L200,60 Q190,60 170,60 L30,60 Q10,60 0,30 Z"
          fill="url(#curvyHighlightGradient)"
        />
        <defs>
          <linearGradient id="curvyHighlightGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0B1E45" />
            <stop offset="100%" stopColor="#1F3E8B" />
          </linearGradient>
        </defs>
      </svg>
    </span>
  );
};

export default CurvyHighlight;
