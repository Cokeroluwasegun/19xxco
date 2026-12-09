import { z } from "zod";

/** Shared by the form (client) and the API route (server). */
export const leadSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.email("Enter a valid email address").max(160),
  whatsapp: z.string().trim().max(30).optional(),
  businessType: z.string().min(1, "Choose a business type").max(60),
  message: z
    .string()
    .trim()
    .min(10, "A sentence or two about what you want to automate")
    .max(1200),
});

export type Lead = z.infer<typeof leadSchema>;

/** Turns Zod issues into a `{ field: message }` map for the form. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const result: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!result[key]) result[key] = issue.message;
  }
  return result;
}
