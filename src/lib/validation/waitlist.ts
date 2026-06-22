import { z } from "zod";

export const waitlistSchema = z.object({
  email: z.string().trim().email().max(254),
  name: z.string().trim().max(100).optional(),
  goal: z.string().trim().max(500).optional(),
  marketingConsent: z.boolean().default(false),
  website: z.string().max(0).optional(),
});

export type WaitlistInput = z.infer<typeof waitlistSchema>;
