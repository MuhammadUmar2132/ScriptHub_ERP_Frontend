"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { ROLE_CONFIG } from "@/lib/constants";
import { UserRole } from "@/types";
import ModuleTableView from "@/components/shared/ModuleTableView";

export default function UsersView() {
  const { users, addUser } = useAuth();
  const [showAddForm, setShowAddForm] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("employee");
  const [department, setDepartment] = useState("Engineering");
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleCreateUser = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    if (!fullName.trim() || !email.trim() || !password.trim()) {
      setFeedback({
        type: "error",
        text: "Please fill in full name, email, and password.",
      });
      return;
    }

    const res = addUser({
      fullName,
      email,
      password,
      role,
      department,
    });

    if (!res.success) {
      setFeedback({
        type: "error",
        text: res.error || "Could not create user.",
      });
      return;
    }

    setFeedback({
      type: "success",
      text: `User ${fullName.trim()} created. They can now sign in on /login.`,
    });
    setFullName("");
    setEmail("");
    setPassword("");
    setShowAddForm(false);
  };

  const rows = users.map((u) => [
    u.id,
    u.fullName,
    u.email,
    ROLE_CONFIG[u.role].label,
    u.department,
    u.status ?? "Active",
  ]);

  const addUserPanel = (
    <div className="space-y-4">
      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className={`rounded-xl border px-4 py-3 text-sm font-medium ${
            feedback.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300"
              : "border-red-200 bg-red-50 text-red-700 dark:border-red-800/60 dark:bg-red-950/40 dark:text-red-300"
          }`}
        >
          {feedback.text}
        </div>
      )}

      {showAddForm && (
        <form
          onSubmit={handleCreateUser}
          noValidate
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              Add New ERP User
            </h2>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="rounded-lg px-2.5 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="new-fullName"
                className="text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Full Name *
              </label>
              <input
                id="new-fullName"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Sara Ali"
                className="erp-input rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="new-email"
                className="text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Work Email *
              </label>
              <input
                id="new-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="sara@scripthub.com"
                className="erp-input rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="new-password"
                className="text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Password *
              </label>
              <input
                id="new-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Temporary password"
                className="erp-input rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="new-role"
                className="text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Assigned Role *
              </label>
              <select
                id="new-role"
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="erp-input rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              >
                <option value="employee">Employee</option>
                <option value="manager">Manager</option>
                <option value="hr">HR</option>
                <option value="admin">System Admin</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="new-department"
                className="text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Department *
              </label>
              <input
                id="new-department"
                type="text"
                required
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                placeholder="e.g. Finance"
                className="erp-input rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                className="min-h-12 w-full rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Save User
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );

  return (
    <ModuleTableView
      title="User Management"
      icon="🔐"
      description="Manage ERP user accounts, assigned roles, and departments."
      columns={["User ID", "Name", "Email", "Role", "Department", "Status"]}
      rows={rows}
      actionLabel="+ Add User"
      onActionClick={() => setShowAddForm((prev) => !prev)}
      extraContent={addUserPanel}
    />
  );
}
