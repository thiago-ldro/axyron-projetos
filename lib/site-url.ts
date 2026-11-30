import {secureUrl} from './projects';

export const siteUrl = secureUrl(process.env.NEXT_PUBLIC_AXYRON_SITE_URL || '') ||
  secureUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : '') ||
  'http://localhost:3000';
