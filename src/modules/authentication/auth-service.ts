import { createClient } from "@/lib/supabase/server";

export type AdminRole = "SUPER_ADMIN" | "ADMIN" | "VIEWER";

const ROLE_HIERARCHY: Record<AdminRole, number> = {
  VIEWER: 1,
  ADMIN: 2,
  SUPER_ADMIN: 3,
};

export interface CurrentAdminUser {
  id: string;
  email: string;
  displayName: string;
  role: AdminRole;
  isActive: boolean;
}

/**
 * Checks if user's role satisfies minimum role requirement.
 */
export function hasRequiredRole(userRole: AdminRole, minimumRequiredRole: AdminRole): boolean {
  return ROLE_HIERARCHY[userRole] >= ROLE_HIERARCHY[minimumRequiredRole];
}

/**
 * Fetches current authenticated admin from Supabase server session.
 * Returns null if not authenticated or not an active admin.
 */
export async function getCurrentAdmin(): Promise<CurrentAdminUser | null> {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return null;
    }

    const { data: profile, error: profileError } = await supabase
      .from("admin_profiles")
      .select("display_name, role, is_active")
      .eq("id", user.id)
      .single();

    if (profileError || !profile || !profile.is_active) {
      return null;
    }

    return {
      id: user.id,
      email: user.email || "",
      displayName: profile.display_name,
      role: profile.role as AdminRole,
      isActive: profile.is_active,
    };
  } catch {
    return null;
  }
}

/**
 * Enforces admin authorization. Throws standard Error if unauthorized.
 */
export async function requireAdmin(minimumRole: AdminRole = "ADMIN"): Promise<CurrentAdminUser> {
  const admin = await getCurrentAdmin();
  if (!admin) {
    throw new Error("UNAUTHORIZED: Admin authentication required");
  }

  if (!hasRequiredRole(admin.role, minimumRole)) {
    throw new Error(`FORBIDDEN: Insufficient privileges (requires ${minimumRole})`);
  }

  return admin;
}
