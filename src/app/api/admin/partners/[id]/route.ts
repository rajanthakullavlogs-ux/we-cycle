export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdminApi } from "@/lib/auth";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const authError = await requireAdminApi();
  if (authError) return authError;

  try {
    const { id } = await params;
    const body = await request.json();

    if (body.type === "category") {
      const category = await prisma.partnerCategory.update({
        where: { id },
        data: {
          name: body.name,
          description: body.description,
          order: body.order,
        },
      });
      return NextResponse.json(category);
    }

    const partner = await prisma.partner.update({
      where: { id },
      data: {
        name: body.name,
        subtitle: body.subtitle,
        tag: body.tag,
        icon: body.icon,
        categoryId: body.categoryId,
      },
    });

    return NextResponse.json(partner);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update partner" }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const authError = await requireAdminApi();
  if (authError) return authError;

  try {
    const { id } = await params;
    const url = new URL(request.url);
    const type = url.searchParams.get("type");

    if (type === "category") {
      await prisma.partnerCategory.delete({
        where: { id },
      });
    } else {
      await prisma.partner.delete({
        where: { id },
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete partner/category" }, { status: 500 });
  }
}
