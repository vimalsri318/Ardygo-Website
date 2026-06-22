import { describe, expect, it } from "vitest";
import { waitlistSchema } from "./waitlist";

describe("waitlistSchema", () => {
  it("accepts a valid minimal signup", () => {
    const result = waitlistSchema.safeParse({ email: "person@example.com" });
    expect(result.success).toBe(true);
  });

  it("rejects malformed email addresses", () => {
    const result = waitlistSchema.safeParse({ email: "not-an-email" });
    expect(result.success).toBe(false);
  });
});
