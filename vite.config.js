import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(process.cwd(), 'index.html'),
        privacy: resolve(process.cwd(), 'privacy-notice.html'),
        apply: resolve(process.cwd(), 'apply.html'),
        review: resolve(process.cwd(), 'review-application.html'),
        payment: resolve(process.cwd(), 'payment.html'),
        applicationReceived: resolve(process.cwd(), 'application-received.html'),
        thankyou: resolve(process.cwd(), 'thankyou.html'),
      },
    },
  },
});
