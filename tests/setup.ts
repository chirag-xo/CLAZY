// Conditional import of jest-dom matchers only when running in a browser/JSDOM environment
if (typeof window !== "undefined") {
  await import("@testing-library/jest-dom/vitest");
}

export {};
