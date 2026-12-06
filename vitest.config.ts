import { defineConfig } from "vitest/config";
import tsconfigPaths from "vite-tsconfig-paths";

// Unit tests are colocated with the code they cover (`*.test.ts(x)`), the same way
// the Playwright specs sit beside their routes.
export default defineConfig({
  plugins: [tsconfigPaths()],
  // The app's .tsx files carry no `React` import (tsconfig sets `jsx: "react-jsx"`),
  // so esbuild has to use the automatic runtime instead of vitest's classic default.
  esbuild: { jsx: "automatic" },
  test: {
    // No jsdom in this project's dependency tree: tests render with
    // `react-dom/server` and assert on the served markup.
    environment: "node",
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
