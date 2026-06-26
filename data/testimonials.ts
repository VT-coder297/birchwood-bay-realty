import { supabase } from "@/lib/supabase";
import { Testimonial } from "@/types";

export async function getTestimonials(): Promise<Testimonial[]> {
  const { data, error } = await supabase.from("testimonials").select("*").order("id");
  if (error) throw error;
  return data as Testimonial[];
}
