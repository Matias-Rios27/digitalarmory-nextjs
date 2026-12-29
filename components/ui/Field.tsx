import React, { useId } from 'react';

export const fieldClass = 'w-full bg-abyss text-snow px-3 border-line read-only:text-mist';

interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
}

// Campo con etiqueta visible y ayuda asociada
export default function Field({ label, hint, ...input }: FieldProps) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block font-bold mb-1">{label}</label>
      <input id={id} aria-describedby={hint ? `${id}-ayuda` : undefined} className={fieldClass} {...input} />
      {hint && <p id={`${id}-ayuda`} className="mt-1 text-xs text-mist">{hint}</p>}
    </div>
  );
}
