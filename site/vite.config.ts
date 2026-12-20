// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { defineConfig } from 'vite';

export default defineConfig({
    base: './',
    server: { fs: { allow: ['..'] } },
});
