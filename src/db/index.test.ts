import { afterEach, expect, test, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

test("getDb throws a helpful error when DATABASE_URL is missing", async () => {
  vi.stubEnv("DATABASE_URL", "");
  const { getDb } = await import("./index");
  expect(() => getDb()).toThrow(/DATABASE_URL is not set/);
});

test("getDb returns a cached instance when DATABASE_URL is set", async () => {
  vi.stubEnv("DATABASE_URL", "postgresql://user:pass@localhost:5432/test");
  const { getDb } = await import("./index");
  expect(getDb()).toBe(getDb());
});
