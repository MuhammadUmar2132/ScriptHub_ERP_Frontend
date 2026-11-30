import { ErpModule, SidebarSection, User, UserRole } from "@/types";

// ─── Mock Users (simulate DB) ────────────────────────────────
export const MOCK_USERS: User[] = [
  {
    id: "USR-001",
    fullName: "Muhammad Umar",
    email: "umar@scripthub.com",
    password: "Admin@123",
    role: "admin",
    department: "IT & Security",
    status: "Active",
  },
  {
    id: "USR-002",
    fullName: "Akif Raza",
    email: "akif@scripthub.com",
    password: "Akif@123",
    role: "employee",
    department: "Engineering",
    status: "Active",
  },
  {
    id: "USR-003",
    fullName: "Bilal Ahmed",
    email: "bilal@scripthub.com",
    password: "Bilal@123",
    role: "manager",
    department: "Operations",
    status: "Active",
  },
  {
    id: "USR-004",
    fullName: "Ayesha Khan",
    email: "ayesha@scripthub.com",
    password: "Ayesha@123",
    role: "hr",
    department: "Human Resources",
    status: "Active",
  },
];

// ─── All ERP Modules ─────────────────────────────────────────
export const ERP_MODULES: ErpModule[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/dashboard",
    icon: "📊",
    description: "Overview & analytics",
    roles: ["admin", "manager", "hr", "employee"],
  },
  {
    id: "employees",
    label: "Employees",
    href: "/dashboard/hr/employees",
    icon: "👥",
    description: "Employee directory & profiles",
    roles: ["admin", "hr", "manager"],
  },
  {
    id: "attendance",
    label: "Attendance",
    href: "/dashboard/hr/attendance",
    icon: "📅",
    description: "Attendance tracking & leave",
    roles: ["admin", "hr", "manager", "employee"],
  },
  {
    id: "payroll",
    label: "Payroll",
    href: "/dashboard/hr/payroll",
    icon: "💰",
    description: "Salary & compensation",
    roles: ["admin", "hr"],
  },
  {
    id: "accounts",
    label: "Accounts",
    href: "/dashboard/finance/accounts",
    icon: "🏦",
    description: "Chart of accounts & ledger",
    roles: ["admin", "manager"],
  },
  {
    id: "invoices",
    label: "Invoices",
    href: "/dashboard/finance/invoices",
    icon: "🧾",
    description: "Billing & invoicing",
    roles: ["admin", "manager"],
  },
  {
    id: "expenses",
    label: "Expenses",
    href: "/dashboard/finance/expenses",
    icon: "💳",
    description: "Expense claims & approvals",
    roles: ["admin", "manager", "hr", "employee"],
  },
  {
    id: "products",
    label: "Products",
    href: "/dashboard/inventory/products",
    icon: "📦",
    description: "Product catalog & stock",
    roles: ["admin", "manager"],
  },
  {
    id: "warehouse",
    label: "Warehouse",
    href: "/dashboard/inventory/warehouse",
    icon: "🏭",
    description: "Warehouse management",
    roles: ["admin", "manager"],
  },
  {
    id: "projects",
    label: "Projects",
    href: "/dashboard/projects",
    icon: "🗂️",
    description: "Project management & tracking",
    roles: ["admin", "manager", "employee"],
  },
  {
    id: "tasks",
    label: "My Tasks",
    href: "/dashboard/tasks",
    icon: "✅",
    description: "Personal task board",
    roles: ["admin", "manager", "hr", "employee"],
  },
  {
    id: "users",
    label: "User Management",
    href: "/dashboard/admin/users",
    icon: "🔐",
    description: "Manage ERP users & roles",
    roles: ["admin"],
  },
  {
    id: "settings",
    label: "Settings",
    href: "/dashboard/admin/settings",
    icon: "⚙️",
    description: "System configuration",
    roles: ["admin"],
  },
];

// ─── Group modules into sidebar sections ─────────────────────
export function getSidebarSections(role: UserRole): SidebarSection[] {
  const allowed = ERP_MODULES.filter((m) => m.roles.includes(role));
  const sections: SidebarSection[] = [];

  const dash = allowed.filter((m) => m.id === "dashboard");
  if (dash.length > 0) sections.push({ title: "Main", modules: dash });

  const hr = allowed.filter((m) =>
    ["employees", "attendance", "payroll"].includes(m.id)
  );
  if (hr.length > 0) sections.push({ title: "HR & People", modules: hr });

  const fin = allowed.filter((m) =>
    ["accounts", "invoices", "expenses"].includes(m.id)
  );
  if (fin.length > 0) sections.push({ title: "Finance", modules: fin });

  const inv = allowed.filter((m) =>
    ["products", "warehouse"].includes(m.id)
  );
  if (inv.length > 0) sections.push({ title: "Inventory", modules: inv });

  const prj = allowed.filter((m) => ["projects", "tasks"].includes(m.id));
  if (prj.length > 0)
    sections.push({ title: "Projects & Tasks", modules: prj });

  const adm = allowed.filter((m) => ["users", "settings"].includes(m.id));
  if (adm.length > 0)
    sections.push({ title: "Administration", modules: adm });

  return sections;
}

// ─── Role labels & badge colors ──────────────────────────────
export const ROLE_CONFIG: Record<UserRole, { label: string; badge: string }> = {
  admin: {
    label: "System Admin",
    badge:
      "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-400/30",
  },
  manager: {
    label: "Manager",
    badge:
      "bg-violet-50 text-violet-700 ring-violet-600/20 dark:bg-violet-950/60 dark:text-violet-300 dark:ring-violet-400/30",
  },
  hr: {
    label: "HR",
    badge:
      "bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-400/30",
  },
  employee: {
    label: "Employee",
    badge:
      "bg-sky-50 text-sky-700 ring-sky-600/20 dark:bg-sky-950/60 dark:text-sky-300 dark:ring-sky-400/30",
  },
};
