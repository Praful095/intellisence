"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function addSubscription(formData: FormData) {
  const supabase = await createClient();

  // 1. Verify the user is securely logged in
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not logged in");

  // 2. Extract data from the form
  const rawData = {
    app_name: formData.get("app_name"),
    category: formData.get("category"),
    seats: Number(formData.get("seats")),
    monthly_cost: Number(formData.get("monthly_cost")),
    status: "Active",
    user_id: user.id,
  };

  // 3. Insert into the Supabase table we created earlier
  const { error } = await supabase.from("subscriptions").insert(rawData);

  if (error) {
    console.error("Error inserting data:", error);
    return { error: error.message };
  }

  // 4. Tell Next.js to refresh the inventory page so the new item appears instantly
  revalidatePath("/inventory");
}
