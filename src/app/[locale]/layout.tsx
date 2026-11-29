import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ThemeProvider from "@/components/providers/ThemeProvider";
import { routing } from "@/i18n/routing";
import { AUTHOR_NAME, SITE_NAME, SITE_URL } from "@/lib/site";
import "../globals.css";

/**
 * This layout IS the application's root layout: there is deliberately no
 * `src/app/layout.tsx`. A root layout above it would have to resolve the locale via
 * `getLocale()` in order to render `<html lang>`, and that forces *every* route to
 * render dynamically (measured: `●` SSG → `ƒ` across the board). Full static rendering
 * wins over having the 404 page inherit the site chrome.
 */

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  authors: [{ name: AUTHOR_NAME }],
  // The site already follows the system theme and has its own theme switch.
  other: { "darkreader-lock": "true" },
};

export default async function RootLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  // Without this guard, `[locale]` accepts any segment ("/anything") and renders the
  // home page under an arbitrary `lang` attribute.
  if (!hasLocale(routing.locales, locale)) notFound();

  // Required in every layout and page for static rendering to be possible.
  setRequestLocale(locale);

  const [t, { Nav, Error }] = await Promise.all([
    getTranslations({ locale, namespace: "Nav" }),
    getMessages({ locale }),
  ]);

  return (
    // `suppressHydrationWarning`: next-themes writes `class` onto <html> from its
    // pre-hydration script, before React takes over.
    <html lang={locale} suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider>
          <NextIntlClientProvider messages={{ Nav, Error }}>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-full focus:bg-cyan-600 focus:px-5 focus:py-3 focus:text-white focus:font-semibold"
            >
              {t("skip_to_content")}
            </a>
            <Header />
            <main id="main-content">{children}</main>
            <Footer />
          </NextIntlClientProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
