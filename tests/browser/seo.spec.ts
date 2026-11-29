import { expect, test } from "@playwright/test";

const publicOrigin = "https://paulnguyen.vercel.app";
const homeTitles = {
    fr: "Paul Nguyen | Étudiant en génie logiciel à Montréal",
    en: "Paul Nguyen | Software Engineering Student in Montréal",
};
const urls = (page: string) => ({
    fr: `${publicOrigin}/fr${page}`,
    en: `${publicOrigin}/en${page}`,
    "x-default": `${publicOrigin}/fr${page}`,
});

for (const locale of ["fr", "en"] as const) {
    test(`publishes the correct ${locale} metadata for home and contact`, async ({ page, request }) => {
        for (const suffix of ["", "/contact"]) {
            const isHome = suffix === "";
            const title = isHome ? homeTitles[locale] : "Contact | Paul Nguyen";
            const localizedUrls = urls(suffix);
            const response = await page.goto(`/${locale}${suffix}`);

            expect(response?.status()).toBe(200);
            await expect(page.locator("html")).toHaveAttribute("lang", locale);
            await expect(page).toHaveTitle(title);
            await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute("href", localizedUrls[locale]);
            for (const [language, url] of Object.entries(localizedUrls)) {
                await expect(page.locator(`head link[rel="alternate"][hreflang="${language}"]`)).toHaveAttribute("href", url);
            }

            const meta = page.locator('head meta[name="description"]');
            await expect(meta).toHaveAttribute("content", isHome ? /Shopify/ : /Contactez|Get in touch/);
            const description = (await meta.getAttribute("content"))!;
            await expect(page.locator('head meta[property="og:url"]')).toHaveAttribute("content", localizedUrls[locale]);
            await expect(page.locator('head meta[property="og:title"]')).toHaveAttribute("content", title);
            await expect(page.locator('head meta[property="og:description"]')).toHaveAttribute("content", description);
            await expect(page.locator('head meta[name="twitter:title"]')).toHaveAttribute("content", title);
            await expect(page.locator('head meta[name="twitter:description"]')).toHaveAttribute("content", description);

            for (const selector of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
                await expect(page.locator(selector)).toHaveAttribute("content", new RegExp(`^https://paulnguyen\\.vercel\\.app/${locale}/opengraph-image(?:\\?|$)`));
            }

            const jsonLd = page.locator('script[type="application/ld+json"]');
            if (isHome) {
                await expect(page.getByRole("heading", { level: 1, name: "Paul Nguyen", exact: true })).toBeVisible();
                expect(JSON.parse(await jsonLd.textContent() ?? "")).toMatchObject({
                    "@type": "ProfilePage",
                    url: localizedUrls[locale],
                    inLanguage: locale,
                    mainEntity: {
                        "@type": "Person",
                        "@id": `${publicOrigin}/fr#person`,
                        name: "Paul Nguyen",
                        sameAs: ["https://github.com/nqlp", "https://www.linkedin.com/in/nqlpaul/"],
                    },
                });
            } else {
                await expect(jsonLd).toHaveCount(0);
            }
        }

        const image = await request.get(`/${locale}/opengraph-image`);
        expect(image.status()).toBe(200);
        expect(image.headers()["content-type"]).toBe("image/png");
    });
}

test("the sitemap lists the four canonical URLs with matching language variants", async ({ page, request }) => {
    const response = await request.get("/sitemap.xml");
    expect(response.status()).toBe(200);
    const entries = await page.evaluate((xml) => {
        const sitemap = new DOMParser().parseFromString(xml, "application/xml");
        return Array.from(sitemap.getElementsByTagName("url"), (entry) => [
            entry.getElementsByTagName("loc")[0].textContent,
            Object.fromEntries(Array.from(entry.getElementsByTagNameNS("http://www.w3.org/1999/xhtml", "link"),
                (link) => [link.getAttribute("hreflang"), link.getAttribute("href")])),
        ]);
    }, await response.text());

    expect(Object.fromEntries(entries)).toEqual({
        [`${publicOrigin}/fr`]: urls(""),
        [`${publicOrigin}/en`]: urls(""),
        [`${publicOrigin}/fr/contact`]: urls("/contact"),
        [`${publicOrigin}/en/contact`]: urls("/contact"),
    });
});
