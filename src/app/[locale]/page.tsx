import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import HeroSection from "@/components/sections/HeroSection";
import Formation from "@/components/sections/Formation";
import ExperienceSection from "@/components/sections/ExperienceSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ContactSection from "@/components/sections/ContactSection";
import MotionProvider from "@/components/providers/MotionProvider";
import { routing } from "@/i18n/routing";
import { localizedPageUrl, portfolioMetadata } from "@/lib/seo";
import { AUTHOR_NAME, SOCIAL_LINKS } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "Meta" });

  return portfolioMetadata({
    locale,
    page: "",
    title: t("title"),
    description: t("description"),
    ogLocale: t("og_locale"),
  });
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Meta" });
  const profileUrl = localizedPageUrl(routing.defaultLocale, "");
  const profile = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: localizedPageUrl(locale, ""),
    inLanguage: locale,
    name: t("title"),
    description: t("description"),
    mainEntity: {
      "@type": "Person",
      "@id": `${profileUrl}#person`,
      url: profileUrl,
      name: AUTHOR_NAME,
      jobTitle: t("role"),
      sameAs: [SOCIAL_LINKS.github, SOCIAL_LINKS.linkedin],
    },
  };

  return (
    <MotionProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, "\\u003c") }}
      />
      <div className="portfolio-page">
        <HeroSection />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <Formation />
        <ContactSection />
      </div>
    </MotionProvider>
  );
}
