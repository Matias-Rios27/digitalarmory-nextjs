import React from 'react';
import Link from 'next/link';

export default function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="tinta marco-fino text-center py-8 space-y-3">
      <p className="text-xl font-bold">{title}</p>
      <p className="text-mist">{text}</p>
      <Link href="/buscar" className="btn btn-primary">Ver catálogo</Link>
    </div>
  );
}
