import { supabase } from "@/lib/supabase";
import { InquiryInput } from "@/types";

export async function submitInquiry(input: InquiryInput): Promise<void> {
  const { error } = await supabase.from("inquiries").insert({
    name: input.name,
    email: input.email,
    phone: input.phone || null,
    inquiry_type: input.inquiryType,
    message: input.message,
    context: input.context || null,
  });
  if (error) throw error;
}
