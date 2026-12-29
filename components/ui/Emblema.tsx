import React from 'react';

// Escudo redondo con dos hachas cruzadas (marca de la tienda)
export default function Emblema({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="23" fill="#5a371c" stroke="#8d857b" strokeWidth="5" />
      <path d="M24 11v42M40 11v42" stroke="#24160b" strokeWidth="1.5" />
      <g stroke="#f3e9d6" strokeWidth="3.5" strokeLinecap="round">
        <path d="M14 52 48 14M50 52 16 14" />
      </g>
      <g fill="#e8952f" stroke="#24160b" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M43 8c8 0 13 5 14 13-6-2-10-1-13 2l-7-8c2-2 4-5 6-7Z" />
        <path d="M21 8C13 8 8 13 7 21c6-2 10-1 13 2l7-8c-2-2-4-5-6-7Z" />
      </g>
      <circle cx="32" cy="33" r="6" fill="#8d857b" stroke="#24160b" strokeWidth="1.5" />
    </svg>
  );
}
