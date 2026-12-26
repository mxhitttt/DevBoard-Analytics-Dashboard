
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const githubToken = env.GITHUB_TOKEN?.trim();

  if (!githubToken) {
    console.warn(
      "[DevBoard] GITHUB_TOKEN missing. GitHub API will use unauthenticated limits."
    );
  } else {
    console.log("[DevBoard] GitHub token detected.");
  }

  return {
    plugins: [react(), tailwindcss()],

    server: {
      proxy: {
        "/api/github": {
          target: "https://api.github.com",
          changeOrigin: true,
          secure: true,
          rewrite: (path) =>
            path.replace(/^\/api\/github/, ""),

          headers: githubToken
            ? {
                Authorization: `Bearer ${githubToken}`,
                Accept: "application/vnd.github+json",
                "X-GitHub-Api-Version": "2022-11-28",
              }
            : {
                Accept: "application/vnd.github+json",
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
