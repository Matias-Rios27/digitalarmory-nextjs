import React from 'react';

interface ProductGalleryProps {
  image: string;
  title: string;
  apagado?: boolean;
}

export default function ProductGallery({ image, title, apagado }: ProductGalleryProps) {
  return (
    <div className="relative w-full max-w-44 md:max-w-md mx-auto aspect-square">
      <img src={image} alt={title} className={`absolute inset-[5%] w-[90%] h-[90%] object-cover rounded-full bg-parchment-light ${apagado ? 'grayscale brightness-60' : ''}`} />
      <img src="/img/vikingo/aro.png" alt="" className="absolute inset-0 w-full h-full" />
    </div>
  );
}
