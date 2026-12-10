import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";

const src = (path: string) => resolve(import.meta.dirname, "src", path);

export default defineConfig({
  plugins: [
    react(),
    dts({
      tsconfigPath: "./tsconfig.build.json",
    }),
  ],
  css: {
    modules: {
      // Prefixo estável e legível; evita colisão com classes dos projetos.
      generateScopedName: "vante-[name]-[local]-[hash:base64:5]",
    },
  },
  build: {
    lib: {
      entry: {
        index: src("index.ts"),
        "marketing/index": src("marketing/index.ts"),
        "icons/index": src("icons/index.ts"),
        "graphics/index": src("graphics/index.ts"),
      },
      formats: ["es"],
      cssFileName: "styles",
    },
    rollupOptions: {
      external: ["react", "react-dom", "react/jsx-runtime"],
      output: {
        // Um arquivo por módulo: quem importa só o Button não carrega o resto.
        preserveModules: true,
        preserveModulesRoot: "src",
        entryFileNames: "[name].js",
        // Componentes interativos precisam disso no App Router do Next.js.
        banner: '"use client";',
      },
    },
    sourcemap: true,
    emptyOutDir: true,
  },
});
