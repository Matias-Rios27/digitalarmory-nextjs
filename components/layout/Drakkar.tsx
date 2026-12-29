import React from 'react';

const escudos = [470, 510, 550, 590, 630, 670, 710];

// Paisaje de fiordo con un drakkar, en silueta, que abre el pie de pagina
export default function Drakkar() {
  return (
    <svg className="block w-full h-28 md:h-44" aria-hidden="true">
      {/* el paisaje se estira a lo ancho; el barco conserva su proporcion */}
      <svg viewBox="0 0 1200 260" preserveAspectRatio="none" width="100%" height="100%">
        <path d="M0 210 110 96l60 60 90-112 120 140 80-60 100 86H0Z" fill="#43301e" opacity="0.75" />
        <path d="M660 210 800 110l70 66 110-130 90 112 56-44 74 96Z" fill="#43301e" opacity="0.75" />
      </svg>
      <svg viewBox="380 0 640 260" width="100%" height="100%">
        <circle cx="860" cy="120" r="62" fill="#e8952f" opacity="0.85" />
        <g fill="#0b0604">
          {/* mastil y vela */}
          <path d="M596 40h8v150h-8z" />
          <path d="M500 58c70 14 132 14 200 0-14 34-14 62 6 98-76 18-140 18-214 0 20-36 22-62 8-98Z" />
          <path d="M600 22l46 10-46 12z" />
          {/* casco con cabeza de dragon */}
          <path d="M430 180c60 18 290 18 350 0 26-10 34-34 30-58-2-16 8-30 26-28l22 10-14 2 12 12c-18-4-26 4-24 18 4 46-16 80-62 92-90 16-250 16-330 0-36-10-60-38-58-72 2-24 22-34 36-22-14 0-20 10-16 20 4 14 14 22 28 26Z" />
          {/* remos */}
          <path d="M480 216l-28 40M530 222l-24 38M580 224l-20 36M630 224l-20 36M680 222l-20 38M730 216l-18 40" stroke="#0b0604" strokeWidth="6" />
        </g>
        {escudos.map((x) => (
          <g key={x}>
            <circle cx={x} cy="192" r="17" fill="#74320a" stroke="#0b0604" strokeWidth="4" />
            <circle cx={x} cy="192" r="5" fill="#c8b597" />
          </g>
        ))}
      </svg>
      <svg viewBox="0 0 1200 260" preserveAspectRatio="none" width="100%" height="100%">
        <path d="M0 232c60-16 100 16 160 0s100 16 160 0 100 16 160 0 100 16 160 0 100 16 160 0 100 16 160 0 100 16 160 0 60 8 80 6v22H0Z" fill="#120c08" />
      </svg>
    </svg>
  );
}
