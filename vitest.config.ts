import { defineConfig } from "vitest/config";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [tsconfigPaths()],
  // The app is compiled by Remix with the automatic JSX runtime (tsconfig
  // `jsx: "react-jsx"`), so the tests must use it too.
  esbuild: {
    jsx: "automatic",
  },
  test: {
    // There is no jsdom in the dependency tree: components are rendered to
    // markup with `react-dom/server`, which needs no DOM.
    environment: "node",
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
