"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";

const prisma = new PrismaClient();

export async function submitContactForm(formData: FormData) {
  try {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const subject = formData.get("subject") as string;
    const message = formData.get("message") as string;

    await prisma.contactMessage.create({
      data: { name, email, subject, message },
    });

    return { success: true };
  } catch (error) {
    console.error("Failed to submit contact form:", error);
    return { error: "Failed to submit message. Please try again." };
  }
}

export async function submitBikeDonation(formData: FormData) {
  try {
    await prisma.bikeDonation.create({
      data: {
        name: formData.get("name") as string,
        email: formData.get("email") as string,
        phone: formData.get("phone") as string,
        bikeType: formData.get("bikeType") as string,
        condition: formData.get("condition") as string,
        notes: formData.get("notes") as string,
      },
    });
    return { success: true };
  } catch (error) {
    console.error("Failed to submit bike donation:", error);
    return { error: "Failed to submit. Please try again." };
  }
}

export async function submitFinancialDonation(formData: FormData) {
  try {
    await prisma.financialDonation.create({
      data: {
        name: formData.get("name") as string,
        email: formData.get("email") as string,
        amount: parseFloat(formData.get("amount") as string),
        frequency: formData.get("frequency") as string,
      },
    });
    return { success: true };
  } catch (error) {
    console.error("Failed to submit financial donation:", error);
    return { error: "Failed to submit. Please try again." };
  }
}

export async function submitBikeRequest(formData: FormData) {
  try {
    await prisma.bikeRequest.create({
      data: {
        name: formData.get("name") as string,
        email: formData.get("email") as string,
        phone: formData.get("phone") as string,
        reason: formData.get("reason") as string,
        height: formData.get("height") as string,
      },
    });
    return { success: true };
  } catch (error) {
    console.error("Failed to submit bike request:", error);
    return { error: "Failed to submit. Please try again." };
  }
}

export async function submitVolunteerApplication(formData: FormData) {
  try {
    await prisma.volunteerApplication.create({
      data: {
        name: formData.get("name") as string,
        email: formData.get("email") as string,
        phone: formData.get("phone") as string,
        availability: formData.get("availability") as string,
        skills: formData.get("skills") as string,
      },
    });
    return { success: true };
  } catch (error) {
    console.error("Failed to submit volunteer application:", error);
    return { error: "Failed to submit. Please try again." };
  }
}
