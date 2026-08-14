"use client";

import { useState, useEffect } from "react";

interface BikeRequest {
  id: string;
  name: string;
  email: string;
  phone?: string;
  reason: string;
  height?: string;
  createdAt: string;
}

export default function AdminBikeRequestsPage() {
  const [requests, setRequests] = useState<BikeRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await fetch("/api/admin/bike-requests");
      const data = await res.json();
      setRequests(data);
    } catch (error) {
      console.error("Failed to fetch bike requests:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this bike request?")) return;

    try {
      const res = await fetch(`/api/admin/bike-requests/${id}`, { method: "DELETE" });
      if (res.ok) {
        setRequests(requests.filter((r) => r.id !== id));
      } else {
        alert("Failed to delete record");
      }
    } catch {
      alert("Failed to delete record");
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display-lg text-headline-lg-mobile md:text-headline-lg text-primary sticker-text uppercase mb-2">
            Bike Requests
          </h1>
          <p className="font-body-lg text-on-surface-variant">Manage applications from community members in need of a bicycle</p>
        </div>
        <button
          onClick={fetchRequests}
          className="px-5 py-2.5 rounded-2xl bg-surface-container-lowest border border-outline-variant hover:bg-surface-container text-primary font-label-btn font-bold text-sm transition-all shadow-xs flex items-center gap-2 self-start sm:self-auto"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Refresh
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center min-h-[300px]">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : requests.length === 0 ? (
        <div className="text-center py-16 bg-surface-container-lowest border border-surface-variant rounded-3xl">
          <p className="font-body-lg text-on-surface-variant">No bike request applications received yet.</p>
        </div>
      ) : (
        <div className="bg-surface-container-lowest border border-surface-variant rounded-3xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left font-body-md text-sm text-on-surface">
              <thead className="bg-surface-container-high text-on-surface-variant text-xs uppercase tracking-wider border-b border-surface-variant font-bold">
                <tr>
                  <th className="px-6 py-4">Applicant Details</th>
                  <th className="px-6 py-4">Height</th>
                  <th className="px-6 py-4">Reason / Need</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-variant">
                {requests.map((item) => (
                  <tr key={item.id} className="hover:bg-surface-container-low/60 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-on-surface">{item.name}</div>
                      <div className="text-xs text-on-surface-variant opacity-80">{item.email}</div>
                      {item.phone && <div className="text-xs text-on-surface-variant/60">{item.phone}</div>}
                    </td>
                    <td className="px-6 py-4 font-semibold text-primary">{item.height || "N/A"}</td>
                    <td className="px-6 py-4 max-w-xs truncate text-on-surface-variant" title={item.reason}>
                      {item.reason}
                    </td>
                    <td className="px-6 py-4 text-xs text-on-surface-variant whitespace-nowrap">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right whitespace-nowrap">
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="px-3.5 py-1.5 rounded-xl bg-error-container/40 hover:bg-error-container text-error border border-error/20 text-xs font-bold font-label-btn transition-colors"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
