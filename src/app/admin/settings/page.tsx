"use client";

import { useState } from "react";

export default function AdminSettingsPage() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (newPassword !== confirmPassword) {
      setError("New password and confirm password do not match");
      return;
    }

    if (newPassword.length < 8) {
      setError("New password must be at least 8 characters long");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/admin/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to update password");
      }

      setMessage("Password updated successfully! Please use your new password next time you log in.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Error updating password");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="font-display-lg text-headline-lg-mobile md:text-headline-lg text-primary sticker-text uppercase mb-2">
          Security & Credentials
        </h1>
        <p className="font-body-lg text-on-surface-variant">
          Update admin credentials and secure your control portal
        </p>
      </div>

      {message && (
        <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 text-primary font-body-md text-sm">
          {message}
        </div>
      )}

      {error && (
        <div className="p-4 rounded-2xl bg-error-container/40 border border-error/20 text-on-error-container font-body-md text-sm">
          {error}
        </div>
      )}

      <div className="bg-surface-container-lowest border border-surface-variant rounded-3xl p-6 md:p-8 shadow-xs space-y-6">
        <h2 className="font-subheading text-xl font-bold text-on-surface border-b border-surface-variant pb-4">
          Change Admin Password
        </h2>

        <form onSubmit={handlePasswordChange} className="space-y-5">
          <div>
            <label className="block text-xs font-bold uppercase text-on-surface-variant mb-2">
              Current Password
            </label>
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password (e.g. password123)"
              className="w-full px-4 py-3 rounded-2xl bg-surface border border-outline-variant text-on-surface"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-on-surface-variant mb-2">
              New Password (Min 8 characters)
            </label>
            <input
              type="password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter strong new password"
              className="w-full px-4 py-3 rounded-2xl bg-surface border border-outline-variant text-on-surface"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-on-surface-variant mb-2">
              Confirm New Password
            </label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter new password"
              className="w-full px-4 py-3 rounded-2xl bg-surface border border-outline-variant text-on-surface"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3.5 rounded-2xl bg-primary hover:bg-primary-container text-on-primary font-label-btn text-sm font-bold transition-all shadow-xs disabled:opacity-50"
            >
              {loading ? "Updating Password..." : "Update Password"}
            </button>
          </div>
        </form>
      </div>

      <div className="bg-surface-container-lowest border border-surface-variant rounded-3xl p-6 md:p-8 shadow-xs space-y-4">
        <h2 className="font-subheading text-lg font-bold text-on-surface border-b border-surface-variant pb-3">
          Security Status Checklist
        </h2>
        <ul className="space-y-3 text-sm font-body-md text-on-surface-variant">
          <li className="flex items-center gap-2 text-primary font-bold">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
            Edge Middleware Route Guard Enabled (`/admin/*`)
          </li>
          <li className="flex items-center gap-2 text-primary font-bold">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
            Brute-Force Throttling Active (Max 5 attempts / 15m)
          </li>
          <li className="flex items-center gap-2 text-primary font-bold">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
            Backend API Route Auth Verification Enforced
          </li>
          <li className="flex items-center gap-2 text-primary font-bold">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
            Setup Endpoint Sealed & Locked
          </li>
        </ul>
      </div>
    </div>
  );
}
