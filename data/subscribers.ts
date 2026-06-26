import { supabase } from "@/lib/supabase";

export async function subscribeEmail(email: string): Promise<void> {
  const { error } = await supabase.from("subscribers").insert({ email });
  // 23505 = unique_violation — already subscribed, treat as success.
  if (error && error.code !== "23505") throw error;
}
