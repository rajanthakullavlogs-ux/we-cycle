export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdminApi } from "@/lib/auth";

export async function GET() {
  const authError = await requireAdminApi();
  if (authError) return authError;

  try {
    const data = await prisma.volunteerApplication.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch volunteer applications" }, { status: 500 });
  }
}
