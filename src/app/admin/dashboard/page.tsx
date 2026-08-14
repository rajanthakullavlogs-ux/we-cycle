"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Stats {
  messages: number;
  bikeDonations: number;
  financialDonations: number;
  financialTotal: number;
  bikeRequests: number;
  volunteers: number;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await fetch("/api/admin/stats");
      const data = await res.json();
      setStats(data);
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const statCards = [
    {
      title: "Contact Messages",
      count: stats?.messages ?? 0,
      link: "/admin/messages",
      bgClass: "bg-surface-container-lowest border-surface-variant hover:border-primary/50",
      accentColor: "text-primary",
    },
    {
      title: "Bike Donations",
      count: stats?.bikeDonations ?? 0,
      link: "/admin/bike-donations",
      bgClass: "bg-surface-container-lowest border-surface-variant hover:border-primary/50",
      accentColor: "text-primary",
    },
    {
      title: "Financial Donations",
      count: stats?.financialDonations ?? 0,
      subtext: `$${(stats?.financialTotal ?? 0).toLocaleString()} Total Funds`,
      link: "/admin/financial-donations",
      bgClass: "bg-primary text-on-primary border-primary hover:bg-primary-container",
      accentColor: "text-secondary-container",
    },
    {
      title: "Bike Requests",
      count: stats?.bikeRequests ?? 0,
      link: "/admin/bike-requests",
      bgClass: "bg-surface-container-lowest border-surface-variant hover:border-primary/50",
      accentColor: "text-primary",
    },
    {
      title: "Volunteer Applications",
      count: stats?.volunteers ?? 0,
      link: "/admin/volunteers",
      bgClass: "bg-surface-container-lowest border-surface-variant hover:border-primary/50",
      accentColor: "text-primary",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display-lg text-headline-lg-mobile md:text-headline-lg text-primary sticker-text uppercase mb-2">
          Overview Dashboard
        </h1>
        <p className="font-subheading text-subheading text-on-surface-variant">
          Real-time statistics & submissions overview
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((card) => (
          <Link
            key={card.title}
            href={card.link}
            className={`block p-6 md:p-8 rounded-3xl border transition-all duration-300 shadow-xs hover:shadow-lg hover:-translate-y-1 ${card.bgClass} group`}
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider opacity-80">{card.title}</p>
                <h3 className="font-display-lg text-display-lg-mobile text-3xl font-extrabold mt-3">{card.count}</h3>
                {card.subtext && <p className="font-body-md text-sm font-semibold mt-2">{card.subtext}</p>}
              </div>
              <div className="p-3 rounded-2xl bg-surface-container/60 opacity-80 group-hover:opacity-100 transition-opacity">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
