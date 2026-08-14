export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdminApi } from "@/lib/auth";

export async function GET() {
  try {
    const categories = await prisma.partnerCategory.findMany({
      include: {
        partners: {
          orderBy: { createdAt: "asc" },
        },
      },
      orderBy: { order: "asc" },
    });
    return NextResponse.json(categories);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch partners" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const authError = await requireAdminApi();
  if (authError) return authError;

  try {
    const body = await request.json();

    if (body.type === "category") {
      const category = await prisma.partnerCategory.create({
        data: {
          name: body.name,
          description: body.description,
          order: body.order ?? 0,
        },
      });
      return NextResponse.json(category);
    }

    const partner = await prisma.partner.create({
      data: {
        name: body.name,
        subtitle: body.subtitle || "",
        tag: body.tag || "Partner",
        icon: body.icon || "handshake",
        categoryId: body.categoryId,
      },
    });

    return NextResponse.json(partner);
  } catch (error) {
    console.error("Failed to create partner/category:", error);
    return NextResponse.json({ error: "Failed to create partner" }, { status: 500 });
  }
}
