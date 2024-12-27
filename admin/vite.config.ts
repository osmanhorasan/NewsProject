import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc"; // Eğer React kullanıyorsanız
import tailwindcss from "tailwindcss";
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/",
  build: {
    chunkSizeWarningLimit: 3000,
  },
  css: {
    postcss: {
      plugins: [tailwindcss()],
    },
  },
});
