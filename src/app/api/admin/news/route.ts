export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdminApi } from "@/lib/auth";

export async function GET() {
  try {
    const articles = await prisma.newsArticle.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(articles);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch news articles" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const authError = await requireAdminApi();
  if (authError) return authError;

  try {
    const { title, category, date, excerpt, content, image } = await request.json();

    if (!title || !excerpt || !content) {
      return NextResponse.json({ error: "Title, excerpt, and content are required" }, { status: 400 });
    }

    const article = await prisma.newsArticle.create({
      data: {
        title,
        category: category || "Community",
        date: date || new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
        excerpt,
        content,
        image: image || "/hero-image.jpg",
      },
    });

    return NextResponse.json(article);
  } catch (error) {
    return NextResponse.json({ error: "Failed to create news article" }, { status: 500 });
  }
}
