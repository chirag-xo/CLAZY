import { describe, it, expect } from "vitest";
import { hasRequiredRole } from "@/modules/authentication/auth-service";

describe("Authentication & RBAC Logic", () => {
  describe("hasRequiredRole", () => {
    it("allows SUPER_ADMIN for all role requirements", () => {
      expect(hasRequiredRole("SUPER_ADMIN", "VIEWER")).toBe(true);
      expect(hasRequiredRole("SUPER_ADMIN", "ADMIN")).toBe(true);
      expect(hasRequiredRole("SUPER_ADMIN", "SUPER_ADMIN")).toBe(true);
    });

    it("allows ADMIN for VIEWER and ADMIN requirements", () => {
      expect(hasRequiredRole("ADMIN", "VIEWER")).toBe(true);
      expect(hasRequiredRole("ADMIN", "ADMIN")).toBe(true);
      expect(hasRequiredRole("ADMIN", "SUPER_ADMIN")).toBe(false);
    });

    it("allows VIEWER only for VIEWER requirements", () => {
      expect(hasRequiredRole("VIEWER", "VIEWER")).toBe(true);
      expect(hasRequiredRole("VIEWER", "ADMIN")).toBe(false);
      expect(hasRequiredRole("VIEWER", "SUPER_ADMIN")).toBe(false);
    });
  });
});
