"use server";
import { prisma } from "@/lib/prisma";
import { generateNutritionPlan } from "@/lib/ai";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export async function submitOnboarding(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return { error: "Unauthorized" };
  }

  const userId = session.user.id;
  const height = parseFloat(formData.get("height") as string);
  const weight = parseFloat(formData.get("weight") as string);
  const age = parseInt(formData.get("age") as string, 10);
  const gender = formData.get("gender") as string;
  const goal = formData.get("goal") as string;
  const dietPreference = formData.get("dietPreference") as string;

  if (!height || !weight || !age || !gender || !goal || !dietPreference) {
    return { error: "Please fill all fields" };
  }

  // Generate Plan via AI
  const aiPlan = await generateNutritionPlan({ height, weight, age, gender, goal, dietPreference });

  // Save to DB
  await prisma.userProfile.upsert({
    where: { userId },
    update: { height, weight, age, gender, goal, dietPreference },
    create: { userId, height, weight, age, gender, goal, dietPreference },
  });

  await prisma.nutritionPlan.upsert({
    where: { userId },
    update: {
      dailyCalories: aiPlan.dailyCalories,
      protein: aiPlan.protein,
      carbs: aiPlan.carbs,
      fats: aiPlan.fats,
      explanation: aiPlan.explanation,
    },
    create: {
      userId,
      dailyCalories: aiPlan.dailyCalories,
      protein: aiPlan.protein,
      carbs: aiPlan.carbs,
      fats: aiPlan.fats,
      explanation: aiPlan.explanation,
    },
  });

  return { success: true };
}
