// @ts-check
import { test, expect } from "@playwright/test";

/**
 * Basic Smoke Test: Verifies the deployment is live and reachable.
 */
test("Stashh landing page loads", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Stashh/i);
});
