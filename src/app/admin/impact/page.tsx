"use client";

import { useState, useEffect } from "react";

interface ImpactStat {
  id: string;
  key: string;
  label: string;
  value: number;
  suffix?: string;
  description?: string;
}

export default function AdminImpactPage() {
  const [stats, setStats] = useState<ImpactStat[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingKey, setSavingKey] = useState<string | null>(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await fetch("/api/admin/impact");
      const data = await res.json();
      setStats(data);
    } catch (error) {
      console.error("Failed to fetch impact stats:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (stat: ImpactStat) => {
    setSavingKey(stat.key);
    try {
      const res = await fetch("/api/admin/impact", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(stat),
      });

      if (res.ok) {
        alert(`Successfully updated "${stat.label}"!`);
      } else {
        alert("Failed to update impact stat.");
      }
    } catch {
      alert("Error updating impact stat.");
    } finally {
      setSavingKey(null);
    }
  };

  const handleInputChange = (key: string, field: keyof ImpactStat, val: string | number) => {
    setStats(
      stats.map((s) => (s.key === key ? { ...s, [field]: val } : s))
    );
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-display-lg text-headline-lg-mobile md:text-headline-lg text-primary sticker-text uppercase mb-2">
            Impact Counters
          </h1>
          <p className="font-body-lg text-on-surface-variant">
            Update key impact metrics displayed across the Homepage and About story pages
          </p>
        </div>
        <button
          onClick={fetchStats}
          className="px-5 py-2.5 rounded-2xl bg-surface-container-lowest border border-outline-variant hover:bg-surface-container text-primary font-label-btn font-bold text-sm transition-all shadow-xs flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Refresh Data
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center min-h-[300px]">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.key}
              className="bg-surface-container-lowest border border-surface-variant rounded-3xl p-6 shadow-xs space-y-4"
            >
              <div className="flex justify-between items-center border-b border-surface-variant pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-primary px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20">
                  Key: {stat.key}
                </span>
                <button
                  onClick={() => handleUpdate(stat)}
                  disabled={savingKey === stat.key}
                  className="px-4 py-2 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-label-btn text-xs font-bold transition-all shadow-xs disabled:opacity-50"
                >
                  {savingKey === stat.key ? "Saving..." : "Save Changes"}
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-bold uppercase text-on-surface-variant mb-1">
                    Label Name
                  </label>
                  <input
                    type="text"
                    value={stat.label}
                    onChange={(e) => handleInputChange(stat.key, "label", e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant text-on-surface font-body-md"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-on-surface-variant mb-1">
                    Suffix (+ / %)
                  </label>
                  <input
                    type="text"
                    value={stat.suffix || ""}
                    onChange={(e) => handleInputChange(stat.key, "suffix", e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant text-on-surface font-body-md"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-on-surface-variant mb-1">
                  Counter Numeric Value
                </label>
                <input
                  type="number"
                  value={stat.value}
                  onChange={(e) => handleInputChange(stat.key, "value", Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant text-primary font-display-lg text-2xl"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-on-surface-variant mb-1">
                  Description / Subtitle
                </label>
                <input
                  type="text"
                  value={stat.description || ""}
                  onChange={(e) => handleInputChange(stat.key, "description", e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant text-on-surface-variant font-body-md text-sm"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
