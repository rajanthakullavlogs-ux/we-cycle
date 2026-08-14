"use client";

import { useState, useEffect } from "react";
import ImageUploader from "@/components/ImageUploader";

interface GalleryItem {
  id: string;
  title: string;
  imageSrc: string;
  order: number;
}

export default function AdminGalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<GalleryItem | null>(null);
  const [title, setTitle] = useState("");
  const [imageSrc, setImageSrc] = useState("");
  const [order, setOrder] = useState(0);

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const res = await fetch("/api/admin/gallery");
      const data = await res.json();
      setItems(data);
    } catch (error) {
      console.error("Failed to fetch gallery items:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAdd = () => {
    setEditingItem(null);
    setTitle("");
    setImageSrc("");
    setOrder(items.length + 1);
    setShowModal(true);
  };

  const handleOpenEdit = (item: GalleryItem) => {
    setEditingItem(item);
    setTitle(item.title);
    setImageSrc(item.imageSrc);
    setOrder(item.order);
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!imageSrc) {
      alert("Please upload or provide an image URL.");
      return;
    }

    try {
      const url = editingItem ? `/api/admin/gallery/${editingItem.id}` : "/api/admin/gallery";
      const method = editingItem ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, imageSrc, order }),
      });

      if (res.ok) {
        setShowModal(false);
        fetchGallery();
      } else {
        alert("Failed to save gallery item.");
      }
    } catch {
      alert("Error saving gallery item.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this photo from the gallery?")) return;

    try {
      const res = await fetch(`/api/admin/gallery/${id}`, { method: "DELETE" });
      if (res.ok) {
        setItems(items.filter((item) => item.id !== id));
      } else {
        alert("Failed to delete photo.");
      }
    } catch {
      alert("Error deleting photo.");
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display-lg text-headline-lg-mobile md:text-headline-lg text-primary sticker-text uppercase mb-2">
            Photo Gallery
          </h1>
          <p className="font-body-lg text-on-surface-variant">
            Upload from device or drag-and-drop photos, manage captions, and set display order
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="px-5 py-2.5 rounded-2xl bg-primary hover:bg-primary-container text-on-primary font-label-btn font-bold text-sm transition-all shadow-xs self-start sm:self-auto"
        >
          + Upload New Photo
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center min-h-[300px]">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-16 bg-surface-container-lowest border border-surface-variant rounded-3xl">
          <p className="font-body-lg text-on-surface-variant">No gallery items found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-surface-container-lowest border border-surface-variant rounded-3xl overflow-hidden shadow-xs flex flex-col group"
            >
              <div className="relative h-48 w-full bg-surface-container overflow-hidden">
                <img
                  src={item.imageSrc}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-on-surface/80 text-on-primary text-xs font-bold">
                  #{item.order}
                </span>
              </div>
              <div className="p-4 flex flex-col justify-between flex-grow">
                <h3 className="font-subheading text-base font-bold text-on-surface line-clamp-2">{item.title}</h3>
                <div className="flex justify-between items-center pt-3 border-t border-surface-variant mt-3">
                  <button
                    onClick={() => handleOpenEdit(item)}
                    className="text-xs font-bold text-primary hover:underline"
                  >
                    Edit Photo
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="text-xs font-bold text-error hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[300] bg-on-surface/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest border border-surface-variant rounded-3xl p-8 max-w-md w-full shadow-2xl space-y-6">
            <h3 className="font-display-lg text-2xl text-primary sticker-text uppercase">
              {editingItem ? "Edit Photo" : "Upload New Photo"}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-on-surface-variant mb-1">Caption / Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Volunteers in Workshop"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-surface border border-outline-variant text-on-surface"
                />
              </div>

              {/* Drag & Drop Upload Component */}
              <ImageUploader
                label="Photo Image (Drag & Drop or Upload)"
                value={imageSrc}
                onChange={(url) => setImageSrc(url)}
              />

              <div>
                <label className="block text-xs font-bold uppercase text-on-surface-variant mb-1">Display Order</label>
                <input
                  type="number"
                  value={order}
                  onChange={(e) => setOrder(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-2xl bg-surface border border-outline-variant text-on-surface"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-surface-variant">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2.5 rounded-2xl bg-surface-container text-on-surface-variant font-label-btn text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-2xl bg-primary text-on-primary font-label-btn text-xs font-bold"
                >
                  {editingItem ? "Save Changes" : "Upload & Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
