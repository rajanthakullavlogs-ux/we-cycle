import { prisma } from "@/lib/db";
import Link from "next/link";
import { notFound } from "next/navigation";
import AnimatedSection from "@/components/AnimatedSection";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const article = await prisma.newsArticle.findUnique({ where: { id: resolvedParams.id } });
  if (!article) return { title: "Article Not Found | We-Cycle" };
  return { title: `${article.title} | We-Cycle News` };
}

export default async function NewsArticle({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const article = await prisma.newsArticle.findUnique({ where: { id: resolvedParams.id } });

  if (!article) {
    notFound();
  }

  return (
    <div className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 lg:py-24 relative z-10">
      <AnimatedSection direction="up" className="max-w-3xl mx-auto">
        <Link
          href="/news"
          className="inline-flex items-center font-label-btn text-label-btn border-2 border-[#0098DA] text-[#0098DA] px-6 py-2 rounded-full hover:bg-[#E0F2FE] transition-colors duration-200 mb-8 group w-fit"
        >
          <span
            className="material-symbols-outlined mr-2 group-hover:-translate-x-1 transition-transform"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            arrow_back
          </span>
          Back to News
        </Link>

        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <span className="bg-[#E0F2FE] text-[#006C9C] font-label-btn text-caption px-3 py-1 rounded-full uppercase tracking-wider">
              {article.category}
            </span>
            <span className="font-caption text-caption text-on-surface-variant">{article.date}</span>
          </div>
          <h1 className="font-display-lg text-[40px] md:text-[56px] leading-tight text-primary mb-6">
            {article.title}
          </h1>
        </div>
      </AnimatedSection>

      <AnimatedSection direction="up" delay={0.1} className="max-w-4xl mx-auto mb-12">
        <div className="rounded-2xl overflow-hidden shadow-md aspect-video relative">
          <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
        </div>
      </AnimatedSection>

      <AnimatedSection direction="up" delay={0.2} className="max-w-3xl mx-auto">
        <div className="prose prose-lg text-on-surface-variant prose-headings:text-primary prose-a:text-[#0098DA]">
          {article.content.split("\n\n").map((paragraph, idx) => (
            <p key={idx} className="font-body-lg text-body-lg mb-6 leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-outline-variant flex justify-between items-center">
          <p className="font-label-btn text-on-surface-variant">Share this article</p>
          <div className="flex gap-4">
            <button className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
              <span className="material-symbols-outlined">share</span>
            </button>
            <button className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
              <span className="material-symbols-outlined">link</span>
            </button>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
