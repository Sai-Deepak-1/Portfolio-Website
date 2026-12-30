import type { Metadata } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { site } from "@/lib/site";
import "./globals.css";

const geist = localFont({ src: "./fonts/GeistVF.woff", weight: "100 900" });
const mono = localFont({ src: "./fonts/GeistMonoVF.woff", variable: "--mono", weight: "100 900" });

export const metadata: Metadata = {
  metadataBase: site,
  openGraph: { type: "website", siteName: "Sai Deepak", url: site },
  twitter: { card: "summary_large_image" },
  title: "Sai Deepak | Full-stack engineer",
  description: "Full-stack engineer based in Hyderabad, India. Selected work in web development, AI and computer vision.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geist.className} ${mono.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
