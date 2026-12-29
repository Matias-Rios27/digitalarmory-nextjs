/**
 * Helper to convert a local file selected from desktop into a Data URL string.
 */
export function readLocalFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Error al leer el archivo de imagen'));
      }
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

// Recorta la foto al centro y la deja en un JPEG cuadrado y liviano
export async function toSquareJpeg(file: File, size = 400): Promise<Blob> {
  const image = await createImageBitmap(file).catch(() => {
    throw new Error('No pudimos leer esa foto. Prueba con un archivo JPG o PNG.');
  });
  const side = Math.min(image.width, image.height);
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext('2d')!;
  context.fillStyle = 'white';
  context.fillRect(0, 0, size, size);
  context.drawImage(image, (image.width - side) / 2, (image.height - side) / 2, side, side, 0, 0, size, size);
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('No pudimos preparar la foto.'))), 'image/jpeg', 0.85);
  });
}
