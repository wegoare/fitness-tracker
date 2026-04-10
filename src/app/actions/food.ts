"use server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { analyzeFoodDetails } from "@/lib/ai";

export async function addFoodLog(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return { error: "Unauthorized" };
  }

  const userId = session.user.id;
  const name = formData.get("name") as string;

  if (!name) {
    return { error: "Food name is required" };
  }

  // Uses AI to do the required calculation
  const nutrients = await analyzeFoodDetails(name);
  console.log("Nutrients", nutrients);

  await prisma.foodLog.create({
    data: {
      userId,
      name,
      calories: nutrients.calories || 0,
      protein: nutrients.protein || 0,
      carbs: nutrients.carbs || 0,
      fats: nutrients.fats || 0,
    },
  });

  revalidatePath("/dashboard");
}

export async function deleteFoodLog(id: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return { error: "Unauthorized" };
  }

  await prisma.foodLog.delete({
    where: {
      id,
      userId: session.user.id,
    },
  });

  revalidatePath("/dashboard");
}

export async function updateFoodLog(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return { error: "Unauthorized" };
  }

  const id = formData.get("id") as string;
  const name = formData.get("name") as string;
  const calories = parseInt(formData.get("calories") as string, 10);
  const protein = parseInt(formData.get("protein") as string, 10) || 0;
  const carbs = parseInt(formData.get("carbs") as string, 10) || 0;
  const fats = parseInt(formData.get("fats") as string, 10) || 0;

  if (!id || !name || isNaN(calories)) {
    return { error: "Required fields missing" };
  }

  await prisma.foodLog.update({
    where: {
      id,
      userId: session.user.id,
    },
    data: {
      name,
      calories,
      protein,
      carbs,
      fats,
    },
  });

  revalidatePath("/dashboard");
}
