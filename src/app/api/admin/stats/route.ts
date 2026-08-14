export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdminApi } from "@/lib/auth";

export async function GET() {
  const authError = await requireAdminApi();
  if (authError) return authError;

  try {
    const [messages, bikeDonations, financialDonations, bikeRequests, volunteers] =
      await Promise.all([
        prisma.contactMessage.count(),
        prisma.bikeDonation.count(),
        prisma.financialDonation.count(),
        prisma.bikeRequest.count(),
        prisma.volunteerApplication.count(),
      ]);

    const financialTotal = await prisma.financialDonation.aggregate({
      _sum: {
        amount: true,
      },
    });

    return NextResponse.json({
      messages,
      bikeDonations,
      financialDonations,
      financialTotal: financialTotal._sum.amount || 0,
      bikeRequests,
      volunteers,
    });
  } catch (error) {
    console.error("Stats fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch stats" },
      { status: 500 }
    );
  }
}
