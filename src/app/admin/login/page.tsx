"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Login failed");
      }

      router.push("/admin/dashboard");
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleRunSetup = async () => {
    try {
      const res = await fetch("/api/admin/setup");
      const data = await res.json();
      alert(data.message || data.error);
    } catch {
      alert("Setup failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-surface-container-low recycle-bg">
      <div className="w-full max-w-md bg-surface-container-lowest border border-surface-variant rounded-3xl p-8 md:p-10 shadow-xl">
        <div className="text-center mb-8">
          <div className="inline-block mb-4">
            <Image src="/logo.png" alt="We-Cycle Logo" width={180} height={59} className="object-contain mx-auto" />
          </div>
          <h1 className="font-display-lg text-headline-lg-mobile text-primary sticker-text uppercase tracking-wider mb-2">
            Admin Portal
          </h1>
          <p className="font-body-md text-on-surface-variant">Sign in to manage We-Cycle website data</p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-error-container/40 border border-error/20 text-on-error-container text-sm font-body-md">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              placeholder="Enter username"
              className="w-full px-4 py-3.5 rounded-2xl bg-surface border border-outline-variant text-on-surface placeholder-on-surface-variant/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-body-md"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              className="w-full px-4 py-3.5 rounded-2xl bg-surface border border-outline-variant text-on-surface placeholder-on-surface-variant/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-body-md"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 px-6 rounded-2xl bg-primary hover:bg-primary-container font-label-btn text-label-btn font-bold text-on-primary transition-all duration-200 shadow-md shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-on-primary border-t-transparent rounded-full animate-spin"></div>
            ) : (
              "Sign In to Control Panel"
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-surface-variant text-center">
          <button
            onClick={handleRunSetup}
            type="button"
            className="text-xs text-on-surface-variant hover:text-primary transition-colors font-body-md underline decoration-outline-variant underline-offset-4"
          >
            First time? Initialize default admin account
          </button>
        </div>
      </div>
    </div>
  );
}
