"use client";

import { useState, useEffect } from "react";
import ImageUploader from "@/components/ImageUploader";

interface NewsArticle {
  id: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  content: string;
  image: string;
}

export default function AdminNewsPage() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [showModal, setShowModal] = useState(false);
  const [editingArticle, setEditingArticle] = useState<NewsArticle | null>(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Community");
  const [date, setDate] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const res = await fetch("/api/admin/news");
      const data = await res.json();
      setArticles(data);
    } catch (error) {
      console.error("Failed to fetch news:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAdd = () => {
    setEditingArticle(null);
    setTitle("");
    setCategory("Community");
    setDate(new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }));
    setExcerpt("");
    setContent("");
    setImage("/hero-image.jpg");
    setShowModal(true);
  };

  const handleOpenEdit = (article: NewsArticle) => {
    setEditingArticle(article);
    setTitle(article.title);
    setCategory(article.category);
    setDate(article.date);
    setExcerpt(article.excerpt);
    setContent(article.content);
    setImage(article.image);
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!image) {
      alert("Please upload or specify a cover image.");
      return;
    }

    try {
      const url = editingArticle ? `/api/admin/news/${editingArticle.id}` : "/api/admin/news";
      const method = editingArticle ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, category, date, excerpt, content, image }),
      });

      if (res.ok) {
        setShowModal(false);
        fetchNews();
      } else {
        alert("Failed to save news article.");
      }
    } catch {
      alert("Error saving news article.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this article?")) return;

    try {
      const res = await fetch(`/api/admin/news/${id}`, { method: "DELETE" });
      if (res.ok) {
        setArticles(articles.filter((a) => a.id !== id));
      } else {
        alert("Failed to delete article.");
      }
    } catch {
      alert("Error deleting article.");
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display-lg text-headline-lg-mobile md:text-headline-lg text-primary sticker-text uppercase mb-2">
            News & Articles
          </h1>
          <p className="font-body-lg text-on-surface-variant">
            Create, edit, and publish news updates, annual reviews, and community stories with drag-and-drop image uploads
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="px-5 py-2.5 rounded-2xl bg-primary hover:bg-primary-container text-on-primary font-label-btn font-bold text-sm transition-all shadow-xs self-start sm:self-auto"
        >
          + Create New Article
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center min-h-[300px]">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : articles.length === 0 ? (
        <div className="text-center py-16 bg-surface-container-lowest border border-surface-variant rounded-3xl">
          <p className="font-body-lg text-on-surface-variant">No news articles found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {articles.map((article) => (
            <div
              key={article.id}
              className="bg-surface-container-lowest border border-surface-variant rounded-3xl overflow-hidden shadow-xs flex flex-col justify-between"
            >
              <div className="p-6 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="bg-secondary-fixed text-on-secondary-fixed font-bold text-xs px-3 py-1 rounded-full uppercase">
                    {article.category}
                  </span>
                  <span className="text-xs text-on-surface-variant">{article.date}</span>
                </div>
                <h3 className="font-subheading text-xl font-bold text-on-surface">{article.title}</h3>
                <p className="font-body-md text-sm text-on-surface-variant line-clamp-3">{article.excerpt}</p>
              </div>

              <div className="px-6 py-4 border-t border-surface-variant bg-surface-container-low flex justify-between items-center">
                <button
                  onClick={() => handleOpenEdit(article)}
                  className="text-xs font-bold text-primary hover:underline font-label-btn"
                >
                  Edit Article
                </button>
                <button
                  onClick={() => handleDelete(article.id)}
                  className="text-xs font-bold text-error hover:underline font-label-btn"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[300] bg-on-surface/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest border border-surface-variant rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl space-y-6">
            <h3 className="font-display-lg text-2xl text-primary sticker-text uppercase">
              {editingArticle ? "Edit Article" : "Create New Article"}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-on-surface-variant mb-1">Article Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 2025 Annual Review"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-surface border border-outline-variant text-on-surface"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-on-surface-variant mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-surface border border-outline-variant text-on-surface"
                  >
                    <option value="Community">Community</option>
                    <option value="Annual Report">Annual Report</option>
                    <option value="Events">Events</option>
                    <option value="Workshop Update">Workshop Update</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-on-surface-variant mb-1">Display Date</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. January 15, 2025"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-surface border border-outline-variant text-on-surface"
                  />
                </div>
              </div>

              {/* Cover Image Drag & Drop Upload Component */}
              <ImageUploader
                label="Article Cover Photo (Drag & Drop or Upload)"
                value={image}
                onChange={(url) => setImage(url)}
              />

              <div>
                <label className="block text-xs font-bold uppercase text-on-surface-variant mb-1">Short Excerpt</label>
                <textarea
                  required
                  rows={2}
                  placeholder="Brief summary of article..."
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-surface border border-outline-variant text-on-surface font-body-md"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-on-surface-variant mb-1">Full Article Content</label>
                <textarea
                  required
                  rows={6}
                  placeholder="Full text of the article..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-surface border border-outline-variant text-on-surface font-body-md"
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
                  {editingArticle ? "Save Changes" : "Publish Article"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
