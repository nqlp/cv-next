import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { Link, routing } from "@/i18n/routing";
import { portfolioMetadata } from "@/lib/seo";
import { AUTHOR_NAME, SOCIAL_LINKS } from "@/lib/site";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    if (!hasLocale(routing.locales, locale)) notFound();
    const [t, tMeta] = await Promise.all([
        getTranslations({ locale, namespace: "Contact" }),
        getTranslations({ locale, namespace: "Meta" }),
    ]);

    return portfolioMetadata({
        locale,
        page: "/contact",
        title: `${t("meta_title")} | ${AUTHOR_NAME}`,
        description: t("meta_description"),
        ogLocale: tMeta("og_locale"),
    });
}

export default async function ContactPage({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    setRequestLocale(locale);

    const t = await getTranslations({ locale, namespace: "Contact" });

    return (
        <div className="contact-page shell">
            <Link href="/" className="contact-back" aria-label={locale === "fr" ? "Retour à l’accueil" : "Back to home"}><ArrowLeft size={18} />Paul Nguyen</Link>
            <h1>
                {t("title")}
            </h1>
            <div className="contact-page-card">
                <p>{t("description")}</p>
                <a
                    href={`mailto:${SOCIAL_LINKS.email}`}
                    className="contact-page-email"
                >
                    {SOCIAL_LINKS.email}
                    <ArrowUpRight size={24} aria-hidden="true" />
                </a>
            </div>
        </div>
    );
}
