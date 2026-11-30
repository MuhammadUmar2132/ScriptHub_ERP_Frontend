// ─── User Roles ──────────────────────────────────────────────
export type UserRole = "employee" | "manager" | "hr" | "admin";

export type UserStatus = "Active" | "Inactive";

export interface User {
  id: string;
  fullName: string;
  email: string;
  password: string; // mock only — use hashed server auth in production
  role: UserRole;
  department: string;
  status?: UserStatus;
  avatar?: string;
}

// ─── ERP Module Definition ───────────────────────────────────
export interface ErpModule {
  id: string;
  label: string;
  href: string;
  icon: string;
  description: string;
  roles: UserRole[];
}

// ─── Sidebar Section ────────────────────────────────────────
export interface SidebarSection {
  title: string;
  modules: ErpModule[];
}
