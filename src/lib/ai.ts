export async function generateNutritionPlan({
  height,
  weight,
  age,
  gender,
  goal,
  dietPreference,
}: any) {
  const prompt = `
    You are an expert fitness coach and nutritionist. Given the following user metrics, generate a daily nutrition plan.
    User Metrics: Height: ${height}cm, Weight: ${weight}kg, Age: ${age}, Gender: ${gender}, Goal: ${goal}, Diet: ${dietPreference}

    Return ONLY a strictly formatted JSON response without any markdown formatting. Do not include markdown code block wrappers like \`\`\`json.
    Expected JSON keys exactly: "dailyCalories" (number), "protein" (number), "carbs" (number), "fats" (number), "explanation" (string).
  `;

  try {
    const response = await fetch("https://text.pollinations.ai/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [
          { role: "system", content: "You must output strictly JSON. No markdown." },
          { role: "user", content: prompt }
        ],
        jsonMode: true,
      })
    });

    const content = await response.text();
    if (!content) throw new Error("No output from Free API");

    return JSON.parse(content);
  } catch (error) {
    console.error("Free API Error:", error);
    return {
      dailyCalories: 2000,
      protein: 150,
      carbs: 200,
      fats: 65,
      explanation: "This is a standard baseline formula generated due to API fallback. Please review your targets.",
    };
  }
}

export async function analyzeFoodDetails(foodName: string) {
  const prompt = `
    You are an expert nutritionist database. Provide the average estimated nutritional values for the following food item/meal: "${foodName}".
    Return a strictly formatted JSON response without markdown wrappers. Do not explain outside the JSON.
    Expected format:
    {
      "calories": number (integer),
      "protein": number (integer in grams),
      "carbs": number (integer in grams),
      "fats": number (integer in grams)
    }
  `;

  try {
    const response = await fetch("https://text.pollinations.ai/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [
          { role: "system", content: "You must output strictly JSON. No markdown." },
          { role: "user", content: prompt }
        ],
        jsonMode: true,
      })
    });
    console.log("Response-ai", response);

    const content = await response.text();
    if (!content) throw new Error("No output from Free API");

    return JSON.parse(content);
  } catch (error) {
    console.error("Free API Error:", error);
    return {
      calories: 250,
      protein: 10,
      carbs: 30,
      fats: 10,
    };
  }
}
