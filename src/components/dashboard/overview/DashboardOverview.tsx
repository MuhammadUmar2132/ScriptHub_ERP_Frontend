"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { ROLE_CONFIG, ERP_MODULES } from "@/lib/constants";

export default function DashboardOverview() {
  const { user } = useAuth();
  if (!user) return null;

  const roleCfg = ROLE_CONFIG[user.role];
  const allowedModules = ERP_MODULES.filter(
    (m) => m.roles.includes(user.role) && m.id !== "dashboard"
  );

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-blue-200/70 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6 dark:border-blue-900/40 dark:from-blue-950/30 dark:via-slate-900 dark:to-indigo-950/20">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Welcome back, {user.fullName.split(" ")[0]}!
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          You are signed in as{" "}
          <span
            className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ${roleCfg.badge}`}
          >
            {roleCfg.label}
          </span>{" "}
          in the <strong>{user.department}</strong> department.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          {
            label: "Active Employees",
            value: "142",
            color: "text-sky-600 dark:text-sky-400",
          },
          {
            label: "Open Tasks",
            value: "23",
            color: "text-violet-600 dark:text-violet-400",
          },
          {
            label: "Pending Approvals",
            value: "7",
            color: "text-amber-600 dark:text-amber-400",
          },
          {
            label: "Revenue (MTD)",
            value: "₨ 2.4M",
            color: "text-emerald-600 dark:text-emerald-400",
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
          >
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {kpi.label}
            </p>
            <p className={`mt-2 text-2xl font-bold ${kpi.color}`}>
              {kpi.value}
            </p>
          </div>
        ))}
      </div>

      <div>
        <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">
          Your Modules
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {allowedModules.map((mod) => (
            <Link
              key={mod.id}
              href={mod.href}
              className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-blue-300 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-800"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-lg group-hover:bg-blue-50 dark:bg-slate-800 dark:group-hover:bg-blue-950/40">
                {mod.icon}
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-300">
                  {mod.label}
                </p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {mod.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">
          Recent Activity
        </h2>
        <div className="space-y-3">
          {[
            {
              time: "2 min ago",
              text: "Bilal Ahmed approved expense claim #EXP-412",
              icon: "✅",
            },
            {
              time: "15 min ago",
              text: "New employee Hamza Ali onboarded to Engineering",
              icon: "👤",
            },
            {
              time: "1 hour ago",
              text: "Invoice #INV-1087 sent to Apex Supplies",
              icon: "🧾",
            },
            {
              time: "3 hours ago",
              text: "Payroll for November processed successfully",
              icon: "💰",
            },
          ].map((activity) => (
            <div
              key={activity.text}
              className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/50 p-3 dark:border-slate-800/60 dark:bg-slate-950/30"
            >
              <span className="mt-0.5 text-sm">{activity.icon}</span>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  {activity.text}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  {activity.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
