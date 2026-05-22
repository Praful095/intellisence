import { NextResponse } from "next/server";
import { oauth2Client } from "@/lib/google";
import { google } from "googleapis";
import { createClient } from "@/lib/supabase/server";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");

  // Agar user ne cancel kar diya ya code nahi mila
  if (!code) {
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_APP_URL}/inventory?error=NoCode`,
    );
  }

  try {
    // 1. Google se aaye code ko Access Token mein badlein
    const { tokens } = await oauth2Client.getToken(code);
    oauth2Client.setCredentials(tokens);

    // 2. Google Admin API ko initialize karein
    const admin = google.admin({ version: "directory_v1", auth: oauth2Client });

    // 3. User ne jo apps (tokens) use kiye hain, unki list nikaalein
    const response = await admin.tokens.list({ userKey: "me" });
    const apps = response.data.items || [];

    // 4. Supabase se currently logged-in user ki ID nikaalein
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) throw new Error("User not logged in");

    // 5. Data ko clean karein aur Supabase table ke format mein set karein
    const newSubscriptions = apps
      .filter((app) => app.displayText) // Sirf woh apps jinme naam ho
      .map((app) => ({
        app_name: app.displayText,
        category: "Discovered (Workspace)",
        seats: 1,
        monthly_cost: 0,
        status: "Active",
        user_id: user.id,
      }));

    // Ek hi app agar 2 baar aa gaya ho, toh usko hatayein (Deduplicate)
    const uniqueApps = Array.from(
      new Map(newSubscriptions.map((item) => [item.app_name, item])).values(),
    );

    // 6. Supabase Database mein Save karein!
    if (uniqueApps.length > 0) {
      const { error } = await supabase.from("subscriptions").insert(uniqueApps);
      if (error) console.error("Supabase Insert Error:", error);
    }

    // 7. Success hone par wapas Dashboard par bhej dein
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_APP_URL}/inventory?sync=success`,
    );
  } catch (error) {
    console.error("Workspace Sync Error:", error);
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_APP_URL}/inventory?error=SyncFailed`,
    );
  }
}
