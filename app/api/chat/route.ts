import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  try {
    // Check if API Key exists before initializing
    if (!process.env.GEMINI_API_KEY) {
      console.error("CRITICAL: GEMINI_API_KEY is missing in .env.local file");
      return NextResponse.json({
        reply: "System Error: AI is currently offline. (API Key missing)",
      });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const body = await req.json();
    const message = body.message || "Hello";

    // Attempt to get user data safely
    const supabase = await createClient();
    const { data: authData, error: authError } = await supabase.auth.getUser();

    let dbContext =
      "The user currently has no active subscriptions tracked in the dashboard.";

    if (authData?.user && !authError) {
      const { data: apps, error: dbError } = await supabase
        .from("subscriptions")
        .select("*")
        .eq("user_id", authData.user.id);

      if (!dbError && apps && apps.length > 0) {
        dbContext = apps
          .map(
            (app) =>
              `App: ${app.app_name} | Cost: $${app.monthly_cost}/mo | Status: ${app.status}`,
          )
          .join("\n");
      }
    }

    const prompt = `
      You are Intellisence Copilot, a helpful financial AI assistant.
      Here is the REAL data from the user's SaaS dashboard:
      
      [DATA START]
      ${dbContext}
      [DATA END]

      Answer the user's query: "${message}"
      Be concise, professional, and do not use markdown headers. If they ask about saving money, refer to the data.
    `;

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash-lite",
    });
    const result = await model.generateContent(prompt);

    return NextResponse.json({ reply: result.response.text() });
  } catch (error: any) {
    console.error("Chat API Detailed Error:", error);
    // Returning a 200 with an error string prevents the frontend widget from completely breaking
    return NextResponse.json({
      reply:
        "Sorry, I encountered a temporary server error while analyzing your data. Please try again.",
    });
  }
}
