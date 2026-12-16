import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [
    react(),
    {
      name: "esniva-client-entry",
      transformIndexHtml: {
        order: "pre",
        handler(html) {
          return html.replace(
            "<!--client-->",
            '<script type="module" src="/client.tsx"></script>',
          );
        },
      },
    },
  ],
  publicDir: isSsrBuild ? false : "public",
  build: { manifest: !isSsrBuild, cssCodeSplit: false },
}));
