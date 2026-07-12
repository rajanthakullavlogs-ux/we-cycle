"use client";

import AnimatedSection from "@/components/AnimatedSection";
import Link from "next/link";
import { useState } from "react";
import { articles } from "@/data/news";

export default function News() {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Annual Reports", "Events", "Community"];

  const filteredArticles = articles.filter(article => {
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
        <p className="font-body-lg text-body-lg text-on-surface-variant mt-4 max-w-2xl">Stories from the shop, community events, and the impact of the bicycle in our neighborhoods.</p>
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-gutter min-h-[500px] relative">
        {/* Background watermark */}
        <div className="absolute inset-0 z-[-1] opacity-5 pointer-events-none"
          style={{
            backgroundImage: "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"200\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"%2300628e\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"21 8 21 2 15 2\"></polyline><polyline points=\"3 16 3 22 9 22\"></polyline><line x1=\"21\" y1=\"2\" x2=\"3\" y2=\"22\"></line><line x1=\"21\" y1=\"22\" x2=\"3\" y2=\"2\"></line></svg>')",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "bottom right"
          }}
        ></div>

        {filteredArticles.length === 0 && (
          <div className="col-span-1 md:col-span-2 text-center py-20 text-on-surface-variant">
            No updates found for this category.
          </div>
        )}

        {filteredArticles.map((article, index) => (
          <AnimatedSection direction="up" delay={0.2 + (index * 0.1)} key={article.id}>
            <article className="bg-surface-container-lowest rounded-xl shadow-[0_16px_32px_-16px_rgba(0,0,0,0.1)] border-t-4 border-[#0098DA] overflow-hidden flex flex-col hover:-translate-y-1 transition-transform duration-300 h-full">
              <div className="h-48 w-full bg-surface-container relative">
                <img 
                  alt={article.title} 
                  className="object-cover w-full h-full absolute inset-0" 
                  src={article.image}
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-[#E0F2FE] text-[#006C9C] font-label-btn text-caption px-3 py-1 rounded-full uppercase tracking-wider">{article.category}</span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <span className="font-caption text-caption text-on-surface-variant mb-2">{article.date}</span>
                <h2 className="font-subheading text-subheading text-primary mb-3 leading-tight">{article.title}</h2>
                <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow">{article.excerpt}</p>
                <Link href={`/news/${article.id}`} className="inline-flex items-center justify-center font-label-btn text-label-btn border-2 border-[#0098DA] text-[#0098DA] px-6 py-2 rounded-full hover:bg-[#E0F2FE] transition-colors duration-200 group mt-auto self-start w-fit">
                  Read more 
                  <span className="material-symbols-outlined ml-1 group-hover:translate-x-1 transition-transform" style={{ fontVariationSettings: "'FILL' 1" }}>arrow_forward</span>
                </Link>
              </div>
            </article>
          </AnimatedSection>
        ))}
      </div>

      <AnimatedSection direction="up" delay={0.6}>
        <div className="mt-12 text-center">
          <button className="font-label-btn text-label-btn border-2 border-[#0098DA] text-[#0098DA] px-8 py-3 rounded-full hover:bg-[#E0F2FE] transition-colors duration-200 inline-flex items-center justify-center">
            Load More Updates
            <span className="material-symbols-outlined ml-2" style={{ fontVariationSettings: "'FILL' 1" }}>refresh</span>
          </button>
        </div>
      </AnimatedSection>
    </div>
  );
}
