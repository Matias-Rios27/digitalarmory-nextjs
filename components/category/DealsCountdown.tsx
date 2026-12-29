'use client';

import React, { useEffect, useState } from 'react';

export default function DealsCountdown() {
  const [timeLeft, setTimeLeft] = useState({ hours: 48, minutes: 24, seconds: 15 });

  // Cuenta regresiva simulada
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const parts = [
    { label: 'horas', value: timeLeft.hours },
    { label: 'minutos', value: timeLeft.minutes },
    { label: 'segundos', value: timeLeft.seconds },
  ];

  return (
    <div className="shrink-0 text-center self-start md:self-center">
      <p className="font-bold">La oferta termina en</p>
      <div className="flex justify-center gap-2 mt-1">
        {parts.map((part) => (
          <div key={part.label}>
            <span className="escudo !w-18 !h-18 md:!w-20 md:!h-20 text-3xl font-bold tabular-nums leading-none">{String(part.value).padStart(2, '0')}</span>
            <span className="block text-sm">{part.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
