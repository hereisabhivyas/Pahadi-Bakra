import { expect, test } from "@playwright/test";

test("home page renders the site navigation", async ({ page }) => {
  const hydrationErrors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error" && message.text().includes("hydrated")) {
      hydrationErrors.push(message.text());
    }
  });
  const response = await page.goto("/");
  await expect(page).toHaveTitle(/Pahadi Bakra/i);
  await expect(page.getByRole("link", { name: /contact/i }).first()).toBeVisible();
  expect(response?.headers()["cache-control"]).toContain("s-maxage=300");
  expect(hydrationErrors).toEqual([]);
});

test("mobile navigation links can be opened", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Open navigation" }).click();

  const mobileNav = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(mobileNav).toBeVisible();
  await mobileNav.getByRole("link", { name: "Treks" }).click();

  await expect(page).toHaveURL(/\/treks$/);
  await expect(page.getByRole("heading", { name: "Treks", exact: true })).toBeVisible();
});

test("mobile navigation groups field work under Projects", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Open navigation" }).click();

  const mobileNav = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(mobileNav.locator("a.sub-link")).toHaveCount(1);
  await mobileNav.getByRole("link", { name: "Projects" }).click();

  await expect(page).toHaveURL(/\/field-work\/projects$/);
  await expect(page.getByRole("navigation", { name: "Field work sections" })).toBeVisible();
});

test("mobile Field Work heading is a link styled like the other sub-link", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Open navigation" }).click();

  const mobileNav = page.getByRole("navigation", { name: "Mobile navigation" });
  const fieldWorkLink = mobileNav.getByRole("link", { name: "Field Work", exact: true });
  const projectsLink = mobileNav.getByRole("link", { name: "Projects", exact: true });
  const otherLink = mobileNav.getByRole("link", { name: "Our Team" });
  const fontStyles = (element: Element) => {
    const styles = getComputedStyle(element);
    return {
      fontFamily: styles.fontFamily,
      fontSize: styles.fontSize,
      fontWeight: styles.fontWeight,
      lineHeight: styles.lineHeight,
    };
  };
  await expect(fieldWorkLink).toBeVisible();
  const otherLinkFont = await otherLink.evaluate(fontStyles);
  await expect(await fieldWorkLink.evaluate(fontStyles)).toEqual(otherLinkFont);
  await expect(await projectsLink.evaluate(fontStyles)).toEqual(otherLinkFont);
  await fieldWorkLink.click();

  await expect(page).toHaveURL(/\/field-work\/projects$/);
});

test("contact page renders the enquiry form", async ({ page }) => {
  await page.goto("/contact");
  await expect(
    page.getByRole("heading", { name: /conversation is a good place to start/i }),
  ).toBeVisible();
  await expect(page.getByLabel(/first name/i)).toBeVisible();
  await expect(page.getByLabel(/email address/i)).toBeVisible();
});

test("admin page does not expose controls before authentication exists", async ({ page }) => {
  await page.goto("/admin");
  await expect(page.getByRole("heading", { name: /administration is not enabled/i })).toBeVisible();
  await expect(page.getByRole("textbox")).toHaveCount(0);
});

test("homepage lineup map renders MapLibre with peak hover popup", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (message) => {
    if (message.type() === "error" && message.text().includes("Worker failed to load")) {
      errors.push(message.text());
    }
  });

  await page.goto("/");
  const lineup = page.locator("section.lineup-section");
  await expect(lineup).toBeVisible();
  const mapStage = lineup.locator(".home-map-stage");
  await expect(mapStage).toBeVisible();
  await mapStage.scrollIntoViewIfNeeded();
  await expect(page.locator(".maplibregl-canvas")).toBeVisible({ timeout: 15000 });
  await expect(
    page.getByRole("application", { name: /interactive flat satellite map/i }),
  ).toBeVisible();

  const marker = page.getByRole("button", { name: /Mount Kolahoi, 5,425 metres/i });
  await expect(marker).toBeVisible({ timeout: 15000 });
  await marker.hover();

  const hoverCard = page.getByRole("dialog", { name: /Mount Kolahoi preview/i });
  await expect(hoverCard).toBeVisible();
  await expect(hoverCard.locator("img").first()).toBeVisible();
  await expect(hoverCard).toContainText(/5,425 m/i);

  expect(errors).toEqual([]);
});
