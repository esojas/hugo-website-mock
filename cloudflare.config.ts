import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'hugo-website-mock',
    compatibilityDate: '2026-12-15',
  },
});