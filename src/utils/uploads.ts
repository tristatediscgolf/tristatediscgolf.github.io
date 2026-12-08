// Photos uploaded through the CMS live in public/images/uploads and are referenced by URL
// ("/images/uploads/x.jpg"). Importing the same files here lets Astro resize them at build time.
import type { ImageMetadata } from 'astro';

const uploads = import.meta.glob<{ default: ImageMetadata }>('../../public/images/uploads/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true });

const byUrl = new Map(
  Object.entries(uploads).map(([path, mod]) => [path.replace('../../public', ''), mod.default])
);

// The build-time image for an uploaded photo's URL, or undefined if it isn't an upload
export const uploadedImage = (url: string | undefined) => (url ? byUrl.get(url) : undefined);
