// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // <-- Bu paket YÜKLÜ ve İÇE AKTARILMIŞ olmalı

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()], // <-- Bu eklenti EKLENMİŞ olmalı
})