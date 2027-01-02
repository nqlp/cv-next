import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { AUTHOR_NAME } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${AUTHOR_NAME} — Portfolio`;

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}

export default async function OpengraphImage({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    const [t, tLocation, avatarBuffer] = await Promise.all([
        getTranslations({ locale, namespace: "Meta" }),
        getTranslations({ locale, namespace: "Location" }),
        readFile(path.join(process.cwd(), "public", "caricature.jpg")),
    ]);
    const avatarSrc = `data:image/jpeg;base64,${avatarBuffer.toString("base64")}`;

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "56px",
                    padding: "72px 80px",
                    background: "linear-gradient(135deg, #0f172a 0%, #155e75 100%)",
                    color: "white",
                    fontFamily: "sans-serif",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        flex: 1,
                    }}
                >
                    <div style={{ display: "flex", width: 96, height: 12, borderRadius: 999, background: "#22d3ee" }} />
                    <div style={{ display: "flex", fontSize: 78, fontWeight: 800, marginTop: 36, lineHeight: 1.05 }}>
                        {AUTHOR_NAME}
                    </div>
                    <div style={{ display: "flex", fontSize: 36, color: "#a5f3fc", marginTop: 18, lineHeight: 1.25 }}>
                        {t("role")}
                    </div>
                    <div style={{ display: "flex", fontSize: 26, color: "#cbd5e1", marginTop: 28 }}>
                        {tLocation("title")}
                    </div>
                </div>
                <div
                    style={{
                        display: "flex",
                        width: 340,
                        height: 425,
                        borderRadius: 28,
                        overflow: "hidden",
                        border: "4px solid rgba(34, 211, 238, 0.45)",
                        boxShadow: "0 24px 60px rgba(0, 0, 0, 0.4)",
                        flexShrink: 0,
                    }}
                >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={avatarSrc}
                        alt={AUTHOR_NAME}
                        width={340}
                        height={425}
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                        }}
                    />
                </div>
            </div>
        ),
        size
    );
}
