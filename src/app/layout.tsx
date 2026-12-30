import type { Metadata } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { siteUrl } from "@/lib/portfolio";
import { profile, site, theme } from "@/config/portfolio";
import "./globals.css";

const geist = localFont({ src: "./fonts/GeistVF.woff", weight: "100 900" });
const mono = localFont({ src: "./fonts/GeistMonoVF.woff", variable: "--mono", weight: "100 900" });

const palette = Object.fromEntries(
  Object.entries({ light: theme.light, dark: theme.dark }).flatMap(([mode, colors]) =>
    Object.entries(colors).map(([name, color]) => [`--${mode}-${name}`, color])
  )
) as React.CSSProperties;

export const metadata: Metadata = {
  metadataBase: siteUrl,
  openGraph: { type: "website", siteName: profile.name, url: site.url },
  twitter: { card: "summary_large_image" },
  title: site.title,
  description: site.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" style={palette} suppressHydrationWarning>
      <body className={`${geist.className} ${mono.variable}`}>
        <ThemeProvider attribute="class" defaultTheme={site.defaultTheme} enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
