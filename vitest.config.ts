import { defineConfig } from "vitest/config";
import { playwright } from "@vitest/browser-playwright";

export default defineConfig({
  test: {
    globals: false,
    coverage: {
      provider: "v8", // "v8" is default; or use "istanbul"
      enabled: true,  // Optional: enables coverage on every test run
      reporter: ["text", "json", "html"],
      include: ["src/**/*.{ts,tsx}"], // Ensures untested files appear in the report
      exclude: ["**/types/**", "**/*.spec.ts"],
      thresholds: {
        lines: 100,
        functions: 100,
        branches: 100,
        statements: 100
      }
    },
    browser: {
      enabled: false,
      provider: playwright({
        launchOptions: {
          args: ["--remote-debugging-port=9333"]
        }
      }),
      headless: true,
      // at least one instance is required
      instances: [{ browser: "chromium" }]
    }
  }
});
