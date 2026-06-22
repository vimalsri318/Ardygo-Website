import { expect, test } from "@playwright/test";

test("renders the Ardygo foundation", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("You know what to do");
});
