import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { indexablePages, languageAlternates, localizedPageUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
    return routing.locales.flatMap((locale) =>
        indexablePages.map((path) => ({
            url: localizedPageUrl(locale, path),
            changeFrequency: "monthly" as const,
            priority: path === "" ? 1 : 0.8,
            alternates: { languages: languageAlternates(path) },
        }))
    );
}
