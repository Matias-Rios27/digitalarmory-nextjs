import React from 'react';

// Trenza nórdica que flanquea los rotulos
export default function Nudo({ className = 'w-16 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 32" className={className} fill="none" aria-hidden="true">
      <path
        d="M2 16C14-2 22-2 32 16s20 18 32 0 22-18 30 0M2 16c12 18 20 18 30 0s20-18 32 0 22 18 30 0"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
