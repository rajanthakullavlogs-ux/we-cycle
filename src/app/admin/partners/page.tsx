"use client";

import { useState, useEffect } from "react";

interface Partner {
  id: string;
  name: string;
  subtitle?: string;
  tag: string;
  icon: string;
  categoryId: string;
}

interface Category {
  id: string;
  name: string;
  description?: string;
  order: number;
  partners: Partner[];
}

export default function AdminPartnersPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  // New Partner Modal / Form State
  const [showAddPartnerModal, setShowAddPartnerModal] = useState(false);
  const [targetCategoryId, setTargetCategoryId] = useState("");
  const [partnerName, setPartnerName] = useState("");
  const [partnerSubtitle, setPartnerSubtitle] = useState("");
  const [partnerTag, setPartnerTag] = useState("");
  const [partnerIcon, setPartnerIcon] = useState("handshake");

  // New Category Modal / Form State
  const [showAddCategoryModal, setShowAddCategoryModal] = useState(false);
  const [categoryName, setCategoryName] = useState("");
  const [categoryDescription, setCategoryDescription] = useState("");

  useEffect(() => {
    fetchPartners();
  }, []);

  const fetchPartners = async () => {
    try {
      const res = await fetch("/api/admin/partners");
      const data = await res.json();
      setCategories(data);
    } catch (error) {
      console.error("Failed to fetch partners:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/admin/partners", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "category",
          name: categoryName,
          description: categoryDescription,
          order: categories.length + 1,
        }),
      });

      if (res.ok) {
        setShowAddCategoryModal(false);
        setCategoryName("");
        setCategoryDescription("");
        fetchPartners();
      } else {
        alert("Failed to create category");
      }
    } catch {
      alert("Error creating category");
    }
  };

  const handleCreatePartner = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/admin/partners", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "partner",
          name: partnerName,
          subtitle: partnerSubtitle,
          tag: partnerTag || "Partner",
          icon: partnerIcon || "handshake",
          categoryId: targetCategoryId,
        }),
      });

      if (res.ok) {
        setShowAddPartnerModal(false);
        setPartnerName("");
        setPartnerSubtitle("");
        setPartnerTag("");
        fetchPartners();
      } else {
        alert("Failed to create partner");
      }
    } catch {
      alert("Error creating partner");
    }
  };

  const handleDeletePartner = async (id: string) => {
    if (!confirm("Are you sure you want to delete this partner agency?")) return;

    try {
      const res = await fetch(`/api/admin/partners/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchPartners();
      } else {
        alert("Failed to delete partner");
      }
    } catch {
      alert("Error deleting partner");
    }
  };

  const handleDeleteCategory = async (id: string) => {
    if (!confirm("Are you sure you want to delete this category AND all its partner agencies?")) return;

    try {
      const res = await fetch(`/api/admin/partners/${id}?type=category`, { method: "DELETE" });
      if (res.ok) {
        fetchPartners();
      } else {
        alert("Failed to delete category");
      }
    } catch {
      alert("Error deleting category");
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display-lg text-headline-lg-mobile md:text-headline-lg text-primary sticker-text uppercase mb-2">
            Manage Partners
          </h1>
          <p className="font-body-lg text-on-surface-variant">
            Organize and manage Ames referral partner agencies by category
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowAddCategoryModal(true)}
            className="px-4 py-2.5 rounded-2xl bg-surface-container-lowest border border-outline-variant hover:bg-surface-container text-primary font-label-btn font-bold text-sm transition-all shadow-xs"
          >
            + Add Category
          </button>
          <button
            onClick={() => {
              if (categories.length > 0) {
                setTargetCategoryId(categories[0].id);
                setShowAddPartnerModal(true);
              } else {
                alert("Please create a category first!");
              }
            }}
            className="px-5 py-2.5 rounded-2xl bg-primary hover:bg-primary-container text-on-primary font-label-btn font-bold text-sm transition-all shadow-xs"
          >
            + Add Partner Agency
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center min-h-[300px]">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : categories.length === 0 ? (
        <div className="text-center py-16 bg-surface-container-lowest border border-surface-variant rounded-3xl">
          <p className="font-body-lg text-on-surface-variant">No partner categories created yet.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="bg-surface-container-lowest border border-surface-variant rounded-3xl p-6 md:p-8 shadow-xs space-y-6"
            >
              <div className="flex justify-between items-start border-b border-surface-variant pb-4">
                <div>
                  <h2 className="font-headline-lg text-2xl text-on-surface">{cat.name}</h2>
                  {cat.description && (
                    <p className="font-body-md text-sm text-on-surface-variant mt-1">{cat.description}</p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setTargetCategoryId(cat.id);
                      setShowAddPartnerModal(true);
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 text-xs font-bold font-label-btn transition-colors"
                  >
                    + Add Partner
                  </button>
                  <button
                    onClick={() => handleDeleteCategory(cat.id)}
                    className="px-3.5 py-1.5 rounded-xl bg-error-container/40 hover:bg-error-container text-error border border-error/20 text-xs font-bold font-label-btn transition-colors"
                  >
                    Delete Category
                  </button>
                </div>
              </div>

              {cat.partners.length === 0 ? (
                <p className="text-sm italic text-on-surface-variant/60 py-2">No agencies added in this category yet.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {cat.partners.map((partner) => (
                    <div
                      key={partner.id}
                      className="bg-surface border border-outline-variant rounded-2xl p-5 flex flex-col justify-between space-y-3 group hover:border-primary transition-all"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-secondary-fixed text-primary flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-xl">{partner.icon}</span>
                        </div>
                        <div>
                          <h4 className="font-subheading text-base font-bold text-on-surface">{partner.name}</h4>
                          {partner.subtitle && (
                            <p className="text-xs text-on-surface-variant/70 italic mt-0.5">{partner.subtitle}</p>
                          )}
                        </div>
                      </div>

                      <div className="flex justify-between items-center pt-2 border-t border-surface-variant">
                        <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-surface-container text-on-surface-variant">
                          {partner.tag}
                        </span>
                        <button
                          onClick={() => handleDeletePartner(partner.id)}
                          className="text-xs text-error hover:underline font-bold"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Modal: Add Category */}
      {showAddCategoryModal && (
        <div className="fixed inset-0 z-[300] bg-on-surface/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest border border-surface-variant rounded-3xl p-8 max-w-md w-full shadow-2xl">
            <h3 className="font-display-lg text-2xl text-primary sticker-text uppercase mb-4">Add Partner Category</h3>
            <form onSubmit={handleCreateCategory} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-on-surface-variant mb-1">Category Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Youth & Family"
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-surface border border-outline-variant text-on-surface"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-on-surface-variant mb-1">Description</label>
                <input
                  type="text"
                  placeholder="Brief description of this category"
                  value={categoryDescription}
                  onChange={(e) => setCategoryDescription(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-surface border border-outline-variant text-on-surface"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddCategoryModal(false)}
                  className="px-4 py-2.5 rounded-2xl bg-surface-container text-on-surface-variant font-label-btn text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-2xl bg-primary text-on-primary font-label-btn text-xs font-bold"
                >
                  Create Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Add Partner */}
      {showAddPartnerModal && (
        <div className="fixed inset-0 z-[300] bg-on-surface/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest border border-surface-variant rounded-3xl p-8 max-w-md w-full shadow-2xl">
            <h3 className="font-display-lg text-2xl text-primary sticker-text uppercase mb-4">Add Partner Agency</h3>
            <form onSubmit={handleCreatePartner} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-on-surface-variant mb-1">Target Category</label>
                <select
                  value={targetCategoryId}
                  onChange={(e) => setTargetCategoryId(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-surface border border-outline-variant text-on-surface"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-on-surface-variant mb-1">Organization Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Boys and Girls Clubs"
                  value={partnerName}
                  onChange={(e) => setPartnerName(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-surface border border-outline-variant text-on-surface"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-on-surface-variant mb-1">Subtitle / Note (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. (formerly Emergency Residence Project)"
                  value={partnerSubtitle}
                  onChange={(e) => setPartnerSubtitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-surface border border-outline-variant text-on-surface"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-on-surface-variant mb-1">Tag</label>
                  <input
                    type="text"
                    placeholder="e.g. Youth"
                    value={partnerTag}
                    onChange={(e) => setPartnerTag(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-surface border border-outline-variant text-on-surface"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-on-surface-variant mb-1">Material Icon</label>
                  <input
                    type="text"
                    placeholder="e.g. home, child_care"
                    value={partnerIcon}
                    onChange={(e) => setPartnerIcon(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-surface border border-outline-variant text-on-surface"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddPartnerModal(false)}
                  className="px-4 py-2.5 rounded-2xl bg-surface-container text-on-surface-variant font-label-btn text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-2xl bg-primary text-on-primary font-label-btn text-xs font-bold"
                >
                  Add Agency
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
