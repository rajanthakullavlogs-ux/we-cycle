export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdminApi } from "@/lib/auth";

export async function GET() {
  try {
    const stats = await prisma.impactStat.findMany({
      orderBy: { key: "asc" },
    });
    return NextResponse.json(stats);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch impact stats" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const authError = await requireAdminApi();
  if (authError) return authError;

  try {
    const { key, value, label, suffix, description } = await request.json();

    if (!key) {
      return NextResponse.json({ error: "Key is required" }, { status: 400 });
    }

    const updated = await prisma.impactStat.upsert({
      where: { key },
      update: {
        value: Number(value),
        label,
        suffix,
        description,
      },
      create: {
        key,
        value: Number(value),
        label,
        suffix,
        description,
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Failed to update impact stat:", error);
    return NextResponse.json({ error: "Failed to update impact stat" }, { status: 500 });
  }
}
