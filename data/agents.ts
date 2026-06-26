import { supabase } from "@/lib/supabase";
import { Agent } from "@/types";

export async function getAgents(): Promise<Agent[]> {
  const { data, error } = await supabase.from("agents").select("*").order("id");
  if (error) throw error;
  return data as Agent[];
}

export async function getAgentById(id: string): Promise<Agent | undefined> {
  const { data, error } = await supabase.from("agents").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return (data as Agent | null) ?? undefined;
}
