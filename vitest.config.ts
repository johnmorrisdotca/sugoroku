import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    testTimeout: 30_000,
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      exclude: ["src/**/*.fixture.ts", "src/**/*.test.ts"],
      reporter: ["text", "json-summary", "html"],
      thresholds: { lines: 57, branches: 53, functions: 48, statements: 58 },
    },
  },
});
