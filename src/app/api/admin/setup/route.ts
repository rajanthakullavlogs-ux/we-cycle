export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const adminCount = await prisma.admin.count();

    // Lock setup if an admin user already exists
    if (adminCount > 0) {
      return NextResponse.json(
        {
          error: "Forbidden: Initial setup has already been completed and locked for security.",
        },
        { status: 403 }
      );
    }

    // 1. Create Default Admin User
    const passwordHash = await bcrypt.hash("password123", 10);
    await prisma.admin.create({
      data: {
        username: "admin",
        passwordHash,
      },
    });

    // 2. Seed Impact Stats if empty
    const impactCount = await prisma.impactStat.count();
    if (impactCount === 0) {
      await prisma.impactStat.createMany({
        data: [
          {
            key: "bikes_refurbished",
            label: "Bikes Refurbished",
            value: 500,
            suffix: "+",
            description: "Saved from landfills and given a second life on the road.",
          },
          {
            key: "volunteer_hours",
            label: "Volunteer Hours",
            value: 1200,
            suffix: "+",
            description: "Donated by passionate community members who want to give back.",
          },
          {
            key: "community_partners",
            label: "Community Partners",
            value: 14,
            suffix: "",
            description: "Working together with local organizations to reach those in need.",
          },
          {
            key: "years_running",
            label: "Years Running",
            value: 10,
            suffix: "",
            description: "Serving the Ames and ISU communities since 2015.",
          },
        ],
      });
    }

    return NextResponse.json({
      success: true,
      message: "Admin account created successfully! Credentials: username 'admin', password 'password123'",
    });
  } catch (error) {
    console.error("Setup error:", error);
    return NextResponse.json(
      { error: "Failed to run setup" },
      { status: 500 }
    );
  }
}
