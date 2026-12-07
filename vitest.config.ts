import { defineConfig } from "vitest/config";
import tsconfigPaths from "vite-tsconfig-paths";

// Unit tests run in Node, without a DOM: the tests render components with
// react-dom/server and assert on the markup, so there is no jsdom to install.
// `jsx: "automatic"` matches the `jsx: "react-jsx"` tsconfig the app builds with.
// `include` is explicit so vitest never collects the Playwright specs in src/app.
export default defineConfig({
  plugins: [tsconfigPaths()],
  esbuild: { jsx: "automatic" },
  test: {
    environment: "node",
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
