"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
} from "react";
import { User, UserRole } from "@/types";
import { MOCK_USERS } from "@/lib/constants";

const USER_STORAGE_KEY = "erp_user";
const USERS_DB_STORAGE_KEY = "erp_users_db";
const AUTH_EVENT = "erp-auth-change";

interface LoginResult {
  success: boolean;
  error?: string;
}

interface NewUserInput {
  fullName: string;
  email: string;
  password: string;
  role: UserRole;
  department: string;
}

interface AuthContextType {
  user: User | null;
  users: User[];
  isLoading: boolean;
  login: (identifier: string, password: string) => LoginResult;
  logout: () => void;
  addUser: (input: NewUserInput) => { success: boolean; error?: string };
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Cached snapshots for useSyncExternalStore referential stability
let cachedUserRaw: string | null = null;
let cachedUserObj: User | null = null;

let cachedUsersRaw: string | null = null;
let cachedUsersList: User[] = MOCK_USERS;

function subscribeToAuthStore(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(AUTH_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(AUTH_EVENT, callback);
  };
}

function getUserSnapshot(): User | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(USER_STORAGE_KEY);
  if (raw === cachedUserRaw) return cachedUserObj;
  cachedUserRaw = raw;
  if (!raw) {
    cachedUserObj = null;
    return null;
  }
  try {
    cachedUserObj = JSON.parse(raw) as User;
  } catch {
    cachedUserObj = null;
  }
  return cachedUserObj;
}

function getUsersSnapshot(): User[] {
  if (typeof window === "undefined") return MOCK_USERS;
  const raw = localStorage.getItem(USERS_DB_STORAGE_KEY);
  if (raw === cachedUsersRaw) return cachedUsersList;
  cachedUsersRaw = raw;
  if (!raw) {
    cachedUsersList = MOCK_USERS;
    return cachedUsersList;
  }
  try {
    const parsed = JSON.parse(raw) as User[];
    cachedUsersList = Array.isArray(parsed) && parsed.length > 0 ? parsed : MOCK_USERS;
  } catch {
    cachedUsersList = MOCK_USERS;
  }
  return cachedUsersList;
}

function getServerUserSnapshot(): User | null {
  return null;
}

function getServerUsersSnapshot(): User[] {
  return MOCK_USERS;
}

function notifyAuthChange(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(AUTH_EVENT));
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const isHydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const user = useSyncExternalStore(
    subscribeToAuthStore,
    getUserSnapshot,
    getServerUserSnapshot
  );

  const users = useSyncExternalStore(
    subscribeToAuthStore,
    getUsersSnapshot,
    getServerUsersSnapshot
  );

  const login = useCallback(
    (identifier: string, password: string): LoginResult => {
      const normalized = identifier.trim().toLowerCase();
      if (!normalized || !password) {
        return { success: false, error: "Please enter both name/email and password." };
      }

      const currentUsers = getUsersSnapshot();

      // Match by exact email, full name, or email prefix / first name
      const found = currentUsers.find((u) => {
        const emailLower = u.email.toLowerCase();
        const nameLower = u.fullName.toLowerCase();
        const emailPrefix = emailLower.split("@")[0];
        return (
          emailLower === normalized ||
          nameLower === normalized ||
          emailPrefix === normalized
        );
      });

      if (!found) {
        return {
          success: false,
          error: `No account found for "${identifier.trim()}". Use a demo account below or check your spelling.`,
        };
      }

      if (found.password !== password) {
        return {
          success: false,
          error: `Incorrect password for ${found.fullName}.`,
        };
      }

      const safeUser: User = { ...found, password: "" };
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(safeUser));
      notifyAuthChange();
      return { success: true };
    },
    []
  );

  const logout = useCallback(() => {
    localStorage.removeItem(USER_STORAGE_KEY);
    notifyAuthChange();
  }, []);

  const addUser = useCallback(
    (input: NewUserInput): { success: boolean; error?: string } => {
      const currentUsers = getUsersSnapshot();
      const emailLower = input.email.trim().toLowerCase();

      if (currentUsers.some((u) => u.email.toLowerCase() === emailLower)) {
        return { success: false, error: "A user with this email already exists." };
      }

      const newUser: User = {
        id: `USR-${String(currentUsers.length + 1).padStart(3, "0")}`,
        fullName: input.fullName.trim(),
        email: emailLower,
        password: input.password,
        role: input.role,
        department: input.department.trim(),
        status: "Active",
      };

      const updated = [newUser, ...currentUsers];
      localStorage.setItem(USERS_DB_STORAGE_KEY, JSON.stringify(updated));
      notifyAuthChange();
      return { success: true };
    },
    []
  );

  return (
    <AuthContext
      value={{
        user: isHydrated ? user : null,
        users,
        isLoading: !isHydrated,
        login,
        logout,
        addUser,
      }}
    >
      {children}
    </AuthContext>
  );
}

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
