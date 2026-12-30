import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base "./"：GitHub Pages 放在子路徑（/repo-name/）也能正確載入資源。
// build 直接輸出到 ../docs，GitHub Pages 選 main 分支 /docs 即可發布；
// public/config.js 會一起複製過去，改伺服器網址不用重新 build。
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  build: {
    outDir: "../docs",
    emptyOutDir: true,
  },
});
