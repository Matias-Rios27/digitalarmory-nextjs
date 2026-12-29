import React from 'react';
import { Image as ImageIcon, Upload } from 'lucide-react';

interface ProductImageFieldProps {
  imageUrl: string;
  onChange: (url: string) => void;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function ProductImageField({ imageUrl, onChange, onFileUpload }: ProductImageFieldProps) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-bold text-snow uppercase flex items-center gap-1">
        <ImageIcon className="w-3.5 h-3.5 text-ember-light" />
        Imagen del Producto (URL o Archivo de Imagen del Escritorio) *
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
        {/* Local File Picker */}
        <label className="flex items-center justify-center gap-2 bg-abyss hover:bg-fjord border border-line text-ember-light text-sm font-bold p-2.5 rounded cursor-pointer transition-colors">
          <Upload className="w-4 h-4 text-ember-light" />
          <span>Subir Imagen de la Computadora</span>
          <input
            type="file"
            accept="image/*"
            onChange={onFileUpload}
            className="hidden"
          />
        </label>

        {/* URL Input */}
        <input
          type="url"
          value={imageUrl}
          onChange={(e) => onChange(e.target.value)}
          placeholder="O pega una URL de imagen..."
          className="bg-abyss text-white text-sm p-2.5 border-line"
        />
      </div>

      {imageUrl && (
        <div className="mt-2 flex items-center gap-3 bg-abyss p-2 rounded border border-line">
          <img src={imageUrl} alt="Preview" className="w-12 h-12 object-contain bg-parchment p-1 rounded" />
          <span className="text-xs text-mist truncate flex-1">{imageUrl}</span>
        </div>
      )}
    </div>
  );
}
