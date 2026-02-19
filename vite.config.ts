
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    // This ensures process.env is available in the browser
    'process.env.API_KEY': JSON.stringify(process.env.API_KEY || process.env.GEMINI_API_KEY),
    'process.env.PAYPAL_CLIENT_ID': JSON.stringify('AUSIj85fdXX-c9SEXIl57BuGHiXCeDjYTZNpMYDZ8XzJy6Ln7FUK5Y-P_P3_ka6GCBDnBS7Z_gr4cfXi'),
    'process.env.PAYPAL_CLIENT_SECRET': JSON.stringify('EFUgtT_J9RsQLQu-dqlIx70l182nv6rIzc8Xxryw_IBp2aCxbF3_WdCSeCFMCSNwgfKCS-uhs6OEPwIZ'),
    'process.env.PAYPAL_MODE': JSON.stringify('live')
  },
  build: {
    outDir: 'dist',
    target: 'esnext'
  }
});
