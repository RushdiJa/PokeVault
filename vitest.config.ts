import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Only run tests from src/ — ignore compiled output in dist/
    include: ["src/**/*.test.ts"],
  },
});
