"use client";

import AnimatedSection from "@/components/AnimatedSection";
import Link from "next/link";
import { useState, useEffect } from "react";

interface NewsArticle {
  id: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  content: string;
  image: string;
}

export default function News() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Annual Reports", "Events", "Community", "Workshop Update"];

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

  const filteredArticles = articles.filter((article) => {
    if (filter === "All") return true;
    if (filter === "Annual Reports") return article.category === "Annual Report";
    return article.category === filter;
  });

  return (
    <div className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 relative z-10 min-h-[500px]">
      {/* Header */}
      <AnimatedSection direction="up" className="mb-12 relative">
        <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg shadow-[2px_2px_0_#00628e,-1px_-1px_0_#00628e,1px_-1px_0_#00628e,-1px_1px_0_#00628e] text-primary inline-block bg-surface-container-lowest px-4 py-2 border-2 border-primary transform -rotate-1">
          News & Community Updates
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant mt-4 max-w-2xl">
          Stories from the shop, community events, and the impact of the bicycle in our neighborhoods.
        </p>
      </AnimatedSection>

      {/* Filters */}
      <AnimatedSection direction="up" delay={0.1}>
        <div className="flex flex-wrap gap-4 mb-12 border-b-2 border-surface-container-highest pb-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`font-label-btn text-label-btn px-4 py-2 rounded-full border-2 transition-all ${
                filter === cat
                  ? "bg-[#E0F2FE] text-[#006C9C] border-[#0098DA]"
                  : "bg-surface text-on-surface-variant border-outline-variant hover:bg-surface-container"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </AnimatedSection>

      {/* News Feed Grid */}
      {loading ? (
        <div className="flex items-center justify-center min-h-[300px]">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter min-h-[500px] relative">
          {filteredArticles.length === 0 && (
            <div className="col-span-1 md:col-span-2 text-center py-20 text-on-surface-variant">
              No updates found for this category.
            </div>
          )}

          {filteredArticles.map((article, index) => (
            <AnimatedSection direction="up" delay={0.2 + (index % 4) * 0.1} key={article.id}>
              <article className="bg-surface-container-lowest rounded-xl shadow-[0_16px_32px_-16px_rgba(0,0,0,0.1)] border-t-4 border-[#0098DA] overflow-hidden flex flex-col hover:-translate-y-1 transition-transform duration-300 h-full">
                <div className="h-48 w-full bg-surface-container relative">
                  <img
                    alt={article.title}
                    className="object-cover w-full h-full absolute inset-0"
                    src={article.image}
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#E0F2FE] text-[#006C9C] font-label-btn text-caption px-3 py-1 rounded-full uppercase tracking-wider">
                      {article.category}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <span className="font-caption text-caption text-on-surface-variant mb-2">{article.date}</span>
                  <h2 className="font-subheading text-subheading text-primary mb-3 leading-tight">{article.title}</h2>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow">{article.excerpt}</p>
                  <Link
                    href={`/news/${article.id}`}
                    className="inline-flex items-center justify-center font-label-btn text-label-btn border-2 border-[#0098DA] text-[#0098DA] px-6 py-2 rounded-full hover:bg-[#E0F2FE] transition-colors duration-200 group mt-auto self-start w-fit"
                  >
                    Read more
                    <span
                      className="material-symbols-outlined ml-1 group-hover:translate-x-1 transition-transform"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      )}
    </div>
  );
}
