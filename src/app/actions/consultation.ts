"use server";

import {
  consultationSchema,
  type ConsultationInput,
} from "@/lib/consultation-schema";

export type ConsultationResult =
  | { ok: true }
  | {
      ok: false;
      error: string;
      fieldErrors?: Partial<Record<keyof ConsultationInput, string>>;
    };

export async function submitConsultation(
  input: ConsultationInput,
): Promise<ConsultationResult> {
  const parsed = consultationSchema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof ConsultationInput, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof ConsultationInput;
      fieldErrors[key] ??= issue.message;
    }
    return {
      ok: false,
      error: "Please check the highlighted fields.",
      fieldErrors,
    };
  }

  // TODO: deliver the enquiry (Zoho Desk, email or CRM). The destination is not decided yet,
  // so submissions are only validated and logged on the server for now.
  console.info("[consultation] new enquiry from", parsed.data.country);

  return { ok: true };
}
