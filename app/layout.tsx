import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-ibm-plex-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://abdullah-hisham.dev"),
  title: {
    default: "عبدالله هشام | Backend Engineer",
    template: "%s | عبدالله هشام",
  },
  description:
    "Portfolio عربي لعبدالله هشام، Backend Engineer متخصص في بناء APIs وأنظمة خلفية قابلة للتوسع باستخدام Node.js وNestJS وPostgreSQL وRedis.",
  keywords: [
    "عبدالله هشام",
    "Backend Engineer",
    "NestJS",
    "Node.js",
    "TypeScript",
    "PostgreSQL",
    "Redis",
    "System Design",
    "Egypt",
  ],
  authors: [{ name: "عبدالله هشام", url: "https://github.com/Abdullah-Hisham" }],
  creator: "عبدالله هشام",
  openGraph: {
    type: "website",
    locale: "ar_EG",
    title: "عبدالله هشام | Backend Engineer",
    description:
      "أنظمة خلفية سريعة وقابلة للتوسع مع تركيز واضح على الأداء وتصميم الأنظمة.",
    siteName: "عبدالله هشام",
  },
  twitter: {
    card: "summary_large_image",
    title: "عبدالله هشام | Backend Engineer",
    description:
      "أنظمة خلفية سريعة وقابلة للتوسع مع تركيز واضح على الأداء وتصميم الأنظمة.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={`${ibmPlexSansArabic.variable} antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
