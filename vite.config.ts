
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const githubToken = env.GITHUB_TOKEN?.trim();

  return {
    plugins: [
      react(),
      tailwindcss(),
    ],

    server: {
      proxy: {
        "/api/github": {
          target: "https://api.github.com",
          changeOrigin: true,
          secure: true,

          rewrite: (path) =>
            path.replace(/^\/api\/github/, ""),

          headers: {
            Accept: "application/vnd.github+json",
            "X-GitHub-Api-Version": "2022-11-28",
            ...(githubToken && {
              Authorization: `Bearer ${githubToken}`,
            }),
          },
        },
      },
    },

    build: {
      target: "es2022",
      cssMinify: true,
      cssCodeSplit: true,
      sourcemap: false,
      reportCompressedSize: true,
    },
  };
});
