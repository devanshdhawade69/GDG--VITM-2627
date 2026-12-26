import React from 'react';

interface TechGridLinesProps {
  className?: string;
  showCrosses?: boolean;
}

export default function TechGridLines({
  className = '',
  showCrosses = true,
}: TechGridLinesProps) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none select-none overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* Precision boundary lines */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute left-6 md:left-12 inset-y-0 w-px bg-gradient-to-b from-transparent via-white/5 to-transparent" />
      <div className="absolute right-6 md:right-12 inset-y-0 w-px bg-gradient-to-b from-transparent via-white/5 to-transparent" />

      {/* Crosshair markers in corners */}
      {showCrosses && (
        <>
          <div className="absolute top-4 left-6 md:left-12 -translate-x-1/2 -translate-y-1/2 font-mono text-[9px] text-white/20 select-none">
            +
          </div>
          <div className="absolute top-4 right-6 md:right-12 translate-x-1/2 -translate-y-1/2 font-mono text-[9px] text-white/20 select-none">
            +
          </div>
          <div className="absolute bottom-4 left-6 md:left-12 -translate-x-1/2 translate-y-1/2 font-mono text-[9px] text-white/20 select-none">
            +
          </div>
          <div className="absolute bottom-4 right-6 md:right-12 translate-x-1/2 translate-y-1/2 font-mono text-[9px] text-white/20 select-none">
            +
          </div>
        </>
      )}
    </div>
  );
}
