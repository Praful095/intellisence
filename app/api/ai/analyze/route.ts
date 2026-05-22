import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { createClient } from "@/lib/supabase/server";

// Gemini Initialize karein
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 1. Database se woh apps uthayein jinki cost abhi $0 hai
    const { data: apps, error: fetchError } = await supabase
      .from("subscriptions")
      .select("id, app_name")
      .eq("user_id", user.id)
      .eq("monthly_cost", 0); // Sirf unhe analyze karein jinme price nahi hai

    if (fetchError || !apps || apps.length === 0) {
      return NextResponse.json({ message: "No new apps to analyze" });
    }

    // 2. Gemini ke liye prompt banayein
    const appNames = apps.map((a) => a.app_name).join(", ");

    const prompt = `
      You are an expert IT Asset Manager. I will give you a list of SaaS applications.
      For each app, provide:
      1. The standard B2B category (e.g., Design, Communication, CRM, Developer Tools).
      2. A realistic estimated monthly cost per user in USD (integer only).
      
      List of apps: ${appNames}
      
      Respond strictly in this JSON array format:
      [
        { "app_name": "App Name", "category": "Category", "estimated_cost": 15 }
      ]
    `;

    // 3. Gemini Model ko call karein (Strict JSON Mode)
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      generationConfig: { responseMimeType: "application/json" },
    });

    const result = await model.generateContent(prompt);
    const aiResponse = result.response.text();
    const analyzedData = JSON.parse(aiResponse);

    // 4. Supabase Database update karein
    for (const item of analyzedData) {
      const targetApp = apps.find(
        (a) => a.app_name.toLowerCase() === item.app_name.toLowerCase(),
      );

      if (targetApp) {
        await supabase
          .from("subscriptions")
          .update({
            category: item.category,
            monthly_cost: item.estimated_cost, // $0 ab real price se replace ho jayega!
          })
          .eq("id", targetApp.id);
      }
    }

    return NextResponse.json({
      success: true,
      message: "AI Analysis Complete!",
      analyzed_count: analyzedData.length,
    });
  } catch (error) {
    console.error("AI Analysis Error:", error);
    return NextResponse.json(
      { error: "Failed to analyze apps" },
      { status: 500 },
    );
  }
}
