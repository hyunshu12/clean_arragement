import type { MetadataRoute } from 'next';

import { APP_NAME } from '@/constants/app';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: APP_NAME,
    short_name: '청소당번',
    description: '학생과 청소 역할을 랜덤 배정하고 수동으로 조정할 수 있는 local-first 웹앱',
    start_url: '/students',
    display: 'standalone',
    background_color: '#f8f9fa',
    theme_color: '#f8f9fa',
    lang: 'ko-KR',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
