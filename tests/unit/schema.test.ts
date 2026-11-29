import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";

describe("Database Schema & Migrations Verification", () => {
  const migrationPath = path.resolve(
    process.cwd(),
    "supabase/migrations/20261130000001_initial_schema.sql"
  );
  const seedPath = path.resolve(process.cwd(), "supabase/seed.sql");

  it("ensures initial schema migration file exists", () => {
    expect(fs.existsSync(migrationPath)).toBe(true);
  });

  it("ensures development seed file exists", () => {
    expect(fs.existsSync(seedPath)).toBe(true);
  });

  describe("Schema Integrity & Non-negotiables", () => {
    const migrationSql = fs.readFileSync(migrationPath, "utf-8");

    it("creates all required core tables", () => {
      const requiredTables = [
        "public.categories",
        "public.venues",
        "public.experiences",
        "public.sessions",
        "public.bookings",
        "public.payment_orders",
        "public.payments",
        "public.refunds",
        "public.admin_profiles",
        "public.private_enquiries",
        "public.check_ins",
        "public.webhook_events",
        "public.audit_logs",
        "public.app_settings",
      ];

      for (const table of requiredTables) {
        expect(migrationSql).toContain(`CREATE TABLE IF NOT EXISTS ${table}`);
      }
    });

    it("enforces session capacity constraint against overselling", () => {
      expect(migrationSql).toContain("CONSTRAINT chk_sessions_capacity_not_exceeded");
      expect(migrationSql).toContain("confirmed_seats + reserved_seats <= max_participants");
    });

    it("enforces integer paise financial constraints", () => {
      expect(migrationSql).toContain("price_in_paise INT NOT NULL CHECK (price_in_paise >= 100)");
      expect(migrationSql).toContain("total_amount_in_paise INT NOT NULL CHECK (total_amount_in_paise >= 100)");
    });

    it("defines atomic inventory functions", () => {
      expect(migrationSql).toContain("FUNCTION public.reserve_seats");
      expect(migrationSql).toContain("FUNCTION public.confirm_booking_payment");
      expect(migrationSql).toContain("FUNCTION public.release_expired_reservations");
      expect(migrationSql).toContain("FUNCTION public.cancel_booking");
    });

    it("enables Row Level Security on all tables", () => {
      expect(migrationSql).toContain("ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;");
      expect(migrationSql).toContain("ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;");
      expect(migrationSql).toContain("ALTER TABLE public.sessions ENABLE ROW LEVEL SECURITY;");
      expect(migrationSql).toContain("ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;");
      expect(migrationSql).toContain("ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;");
    });
  });

  describe("Seed Data Quality", () => {
    const seedSql = fs.readFileSync(seedPath, "utf-8");

    it("seeds workshops across Haridwar, Dehradun, and Rishikesh", () => {
      expect(seedSql).toContain("Haridwar");
      expect(seedSql).toContain("Dehradun");
      expect(seedSql).toContain("Rishikesh");
    });

    it("seeds real venues", () => {
      expect(seedSql).toContain("Snowberry Café");
      expect(seedSql).toContain("The Mountain Brew");
      expect(seedSql).toContain("Ganga View Terrace Lounge");
    });

    it("seeds realistic pricing in integer paise", () => {
      expect(seedSql).toContain("34900"); // ₹349
      expect(seedSql).toContain("49900"); // ₹499
      expect(seedSql).toContain("39900"); // ₹399
    });
  });
});
