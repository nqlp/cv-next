import { expect, test } from "@playwright/test";

test("preserves the query and section anchor when switching languages", async ({ page }) => {
    const suffix = "?ref=portfolio&tag=web%20apps&tag=design#projects";
    await page.goto(`/en${suffix}`);

    const header = page.getByRole("banner");
    await header.getByRole("button", { name: "Switch to French" }).click();
    await expect(page).toHaveURL(`/fr${suffix}`);
    await expect(page.locator("html")).toHaveAttribute("lang", "fr");

    await header.getByRole("button", { name: "Passer à l'anglais" }).click();
    await expect(page).toHaveURL(`/en${suffix}`);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("preserves an anchor without a query from the mobile menu", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/en#experiences");

    await page.getByRole("button", { name: "Open menu" }).click();
    await page.locator("#mobile-menu").getByRole("button", { name: "Switch to French" }).click();
    await expect(page).toHaveURL("/fr#experiences");
});
