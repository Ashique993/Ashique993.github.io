import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: process.env.VITE_BASE || '/portfolio/',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        work: resolve(__dirname, 'work/index.html'),
        salesOutreach: resolve(__dirname, 'work/sales-outreach/index.html'),
        financialAnalytics: resolve(__dirname, 'work/financial-analytics/index.html'),
        about: resolve(__dirname, 'about/index.html'),
        contact: resolve(__dirname, 'contact/index.html'),
        notFound: resolve(__dirname, '404.html'),
      },
    },
  },
  server: {
    port: 5173,
    open: false,
  },
});
