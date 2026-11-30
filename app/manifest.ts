import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: 'OSO',
    description: site.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#07090a',
    theme_color: '#07090a',
    icons: [{ src: '/icon.png', sizes: '512x512', type: 'image/png' }],
  };
}
