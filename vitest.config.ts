import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      exclude: ["src/**/*.fixture.ts", "src/**/*.test.ts"],
      reporter: ["text", "json-summary", "html"],
      thresholds: { lines: 56, branches: 53, functions: 47, statements: 57 },
    },
  },
});
