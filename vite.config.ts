import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Vercel sets these while it builds. On a laptop they are missing.
const commit = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) || "local";
const branch = process.env.VERCEL_GIT_COMMIT_REF || "local";

export default defineConfig({
  plugins: [react()],
  define: {
    __BUILD_COMMIT__: JSON.stringify(commit),
    __BUILD_BRANCH__: JSON.stringify(branch),
  },
});
