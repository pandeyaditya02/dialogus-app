"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";

export default function AdminHeader() {
  const pathname = usePathname();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  // Don't show the full header/logout on the login page
  const isLoginPage = pathname === "/admin/login";

  async function handleLogout() {
    setLogoutError("");
    setIsLoggingOut(true);
    try {
      const res = await fetch("/api/auth/logout", { method: "POST" });
      if (!res.ok) {
        throw new Error("Sign out failed");
      }
      window.location.href = "/admin/login";
    } catch {
      setLogoutError("Failed to sign out. Please try again.");
      setIsLoggingOut(false);
    }
  }

  return (
    <header className="bg-white border-b border-zinc-200 px-6 py-4 sticky top-0 z-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-lg font-bold text-zinc-900">Dialogus</span>
          <span className="text-zinc-300" aria-hidden="true">
            |
          </span>
          <span className="text-sm text-zinc-600">Admin</span>
        </div>

        {!isLoginPage && (
          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="text-sm text-zinc-600 hover:text-zinc-900 disabled:opacity-50 transition-colors font-medium cursor-pointer"
          >
            {isLoggingOut ? "Signing out..." : "Sign out"}
          </button>
        )}
      </div>

      {logoutError && (
        <p role="alert" className="mt-2 text-xs text-red-700 font-medium">
          {logoutError}
        </p>
      )}
    </header>
  );
}
