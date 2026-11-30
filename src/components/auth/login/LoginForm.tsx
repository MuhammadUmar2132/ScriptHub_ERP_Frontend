"use client";

import React, { useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { MOCK_USERS, ROLE_CONFIG } from "@/lib/constants";

export default function LoginForm() {
  const router = useRouter();
  const { login } = useAuth();
  const formRef = useRef<HTMLFormElement>(null);
  const identifierRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const headingId = useId();
  const statusId = useId();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const syncFieldAria = (el: HTMLInputElement) => {
    const isInvalid = !el.validity.valid;
    el.setAttribute("aria-invalid", isInvalid ? "true" : "false");
    const errorId = el.dataset.error;
    if (!errorId) return;

    const existing = (el.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter((id) => id && id !== errorId);

    if (isInvalid) existing.push(errorId);
    if (existing.length > 0) {
      el.setAttribute("aria-describedby", existing.join(" "));
    } else {
      el.removeAttribute("aria-describedby");
    }
  };

  const handleFieldBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const el = e.currentTarget;
    if (el.value.trim().length > 0 || el.required) {
      syncFieldAria(el);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const form = formRef.current;
    if (form && !form.checkValidity()) {
      const inputs = [identifierRef.current, passwordRef.current].filter(
        (el): el is HTMLInputElement => el !== null
      );
      let firstInvalid: HTMLInputElement | null = null;
      for (const input of inputs) {
        if (!input.validity.valid) {
          syncFieldAria(input);
          input.classList.add("user-invalid-fallback");
          if (!firstInvalid) firstInvalid = input;
        }
      }
      firstInvalid?.focus();
      return;
    }

    setIsLoading(true);
    const result = login(identifier, password);
    if (result.success) {
      router.push("/dashboard");
    } else {
      setError(result.error || "Login failed.");
      setIsLoading(false);
    }
  };

  const fillDemoUser = (email: string, demoPassword: string) => {
    setIdentifier(email);
    setPassword(demoPassword);
    setError("");
    [identifierRef.current, passwordRef.current].forEach((el) => {
      if (el) {
        el.classList.remove("user-invalid-fallback");
        el.setAttribute("aria-invalid", "false");
      }
    });
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-8 dark:bg-[#090d16]">
      {/* Branding */}
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-xl font-bold text-white shadow-lg">
          SH
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          ScriptHub ERP
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Enterprise Resource &amp; Workforce Portal
        </p>
      </div>

      {/* Login Card */}
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <h2
          id={headingId}
          className="mb-1 text-lg font-semibold text-slate-900 dark:text-white"
        >
          Sign in to your workspace
        </h2>
        <p className="mb-6 text-sm text-slate-500 dark:text-slate-400">
          Enter your name or work email along with your password.
        </p>

        {/* Auth Error Banner */}
        <div
          id={statusId}
          role="alert"
          aria-live="assertive"
          className={
            error
              ? "mb-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-800/60 dark:bg-red-950/40 dark:text-red-300"
              : "visually-hidden"
          }
        >
          {error && (
            <>
              <span role="img" aria-label="Error">
                ⚠
              </span>
              <span>{error}</span>
            </>
          )}
        </div>

        <form
          ref={formRef}
          method="POST"
          action="#"
          onSubmit={handleSubmit}
          aria-labelledby={headingId}
          noValidate
          className="space-y-5"
        >
          {/* Name or Work Email (type="text" accepts both names and emails without browser false-invalid rejections) */}
          <div className="field-group flex flex-col gap-1.5">
            <label
              htmlFor="identifier"
              className="text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Name or Work Email <span aria-hidden="true">*</span>
            </label>
            <span
              id="identifier-hint"
              className="text-xs text-slate-500 dark:text-slate-400"
            >
              Example: umar, Muhammad Umar, or umar@scripthub.com
            </span>
            <input
              ref={identifierRef}
              id="identifier"
              name="identifier"
              type="text"
              required
              autoComplete="username"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              aria-invalid="false"
              aria-describedby="identifier-hint"
              data-error="identifier-error"
              value={identifier}
              onBlur={handleFieldBlur}
              onChange={(e) => {
                setIdentifier(e.target.value);
                if (e.currentTarget.getAttribute("aria-invalid") === "true") {
                  syncFieldAria(e.currentTarget);
                }
              }}
              placeholder="Enter name or email"
              className="erp-input w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
            <div
              id="identifier-error"
              className="error-msg items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
            >
              <span role="img" aria-label="Error">
                ⚠
              </span>
              Please enter your name or work email.
            </div>
          </div>

          {/* Password */}
          <div className="field-group flex flex-col gap-1.5">
            <label
              htmlFor="password"
              className="text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Password <span aria-hidden="true">*</span>
            </label>
            <div className="relative flex items-center">
              <input
                ref={passwordRef}
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                enterKeyHint="done"
                aria-invalid="false"
                data-error="password-error"
                value={password}
                onBlur={handleFieldBlur}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (e.currentTarget.getAttribute("aria-invalid") === "true") {
                    syncFieldAria(e.currentTarget);
                  }
                }}
                placeholder="Enter your password"
                className="erp-input w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-20 pl-3.5 text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              <button
                type="button"
                aria-pressed={showPassword}
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-2 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            <div
              id="password-error"
              className="error-msg items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
            >
              <span role="img" aria-label="Error">
                ⚠
              </span>
              Please enter your password.
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="flex min-h-12 w-full items-center justify-center rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
          >
            {isLoading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        {/* Quick Demo Accounts */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <p className="mb-2.5 text-xs font-semibold text-slate-600 dark:text-slate-400">
            Quick Fill Demo Accounts (click to fill):
          </p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {MOCK_USERS.map((u) => {
              const roleMeta = ROLE_CONFIG[u.role];
              return (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => fillDemoUser(u.email, u.password)}
                  className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-left text-xs transition hover:border-blue-400 hover:bg-blue-50/40 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
                >
                  <span className="truncate font-medium text-slate-800 dark:text-slate-200">
                    {u.fullName.split(" ")[0]}
                  </span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ring-1 ${roleMeta.badge}`}
                  >
                    {roleMeta.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <p className="mt-6 text-xs text-slate-400 dark:text-slate-600">
        © 2026 ScriptHub Technologies — All rights reserved.
      </p>
    </div>
  );
}
