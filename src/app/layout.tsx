import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { site } from "@/site.config";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

// Rule 2: meta tags + preview image (opengraph-image.tsx sits beside this file).
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | ${site.tagline}`,
  description: site.description,
  openGraph: {
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    type: "website",
    locale: "en_PH",
    siteName: site.name,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#fbf8f4",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`no-js ${geistSans.variable} ${geistMono.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Play the intro once per visit; later page loads skip straight in. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{var h=document.documentElement;if(sessionStorage.getItem('intro'))h.classList.add('no-intro');sessionStorage.setItem('intro','1')}catch(e){}",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
