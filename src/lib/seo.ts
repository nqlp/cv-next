import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { AUTHOR_NAME, SITE_NAME, SITE_URL } from "@/lib/site";

type SiteLocale = (typeof routing.locales)[number];
export const indexablePages = ["", "/contact"] as const;
type IndexablePage = (typeof indexablePages)[number];

export function localizedPageUrl(locale: SiteLocale, page: IndexablePage) {
    return `${SITE_URL}/${locale}${page}`;
}

export function languageAlternates(page: IndexablePage) {
    return Object.fromEntries([
        ...routing.locales.map((locale) => [locale, localizedPageUrl(locale, page)]),
        ["x-default", localizedPageUrl(routing.defaultLocale, page)],
    ]);
}

export function portfolioMetadata({ locale, page, title, description, ogLocale }: {
    locale: SiteLocale;
    page: IndexablePage;
    title: string;
    description: string;
    ogLocale: string;
}): Metadata {
    const url = localizedPageUrl(locale, page);
    const images = [{ url: `/${locale}/opengraph-image`, alt: `${AUTHOR_NAME} — Portfolio` }];

    return {
        title,
        description,
        alternates: { canonical: url, languages: languageAlternates(page) },
        openGraph: {
            title,
            description,
            url,
            images,
            siteName: SITE_NAME,
            locale: ogLocale,
            type: "website",
        },
        twitter: { title, description, images, card: "summary_large_image" },
    };
}
