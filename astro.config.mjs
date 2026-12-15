import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

const repository = process.env.GITHUB_REPOSITORY?.split('/')[1];
const owner = process.env.GITHUB_REPOSITORY?.split('/')[0];

export default defineConfig({
  site: owner ? `https://${owner}.github.io` : undefined,
  base: process.env.BASE_PATH || (repository ? `/${repository}` : '/'),
  integrations: [react()],
});