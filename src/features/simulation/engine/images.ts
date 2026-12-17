import { assetUrl } from '@/lib/config';

export type ImageMap = ReadonlyMap<string, HTMLImageElement>;

const cache = new Map<string, Promise<HTMLImageElement>>();

function loadImage(path: string): Promise<HTMLImageElement> {
  const cached = cache.get(path);
  if (cached) return cached;

  const promise = new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${path}`));
    img.src = assetUrl(path);
  });
  // Drop failed loads so a later visit can retry.
  promise.catch(() => cache.delete(path));
  cache.set(path, promise);
  return promise;
}

export async function loadImages(paths: readonly string[]): Promise<ImageMap> {
  const unique = [...new Set(paths)];
  const images = await Promise.all(unique.map(loadImage));
  return new Map(unique.map((path, i) => [path, images[i] as HTMLImageElement]));
}

export function requireImage(images: ImageMap, path: string): HTMLImageElement {
  const image = images.get(path);
  if (!image) throw new Error(`Image not preloaded: ${path}`);
  return image;
}
