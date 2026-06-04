import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";
import { Agentation } from "agentation";
import { localBusinessSchema, doctorSchema } from "@/lib/seo";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://astasmile.ae"),
  title: {
    default: "Asta Smile Dental Clinic | Veneers & Hollywood Smile | Al Barsha Dubai",
    template: "%s | Asta Smile Dental Clinic Dubai",
  },
  description:
    "Asta Smile Dental Clinic in Al Barsha, Dubai. Dr. Alaaddin — 18+ years in cosmetic dentistry. Veneers, Hollywood Smile & Teeth Whitening. Call 04 578 2965.",
  keywords: [
    "dental clinic Al Barsha Dubai",
    "veneers Dubai",
    "Hollywood Smile Dubai",
    "smile makeover Dubai",
    "cosmetic dentist Dubai",
    "Dr Alaaddin dentist Dubai",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="preload"
          href="https://cdn.jsdelivr.net/gh/nicholasio/mango-grotesque@main/fonts/MangoGrotesque-Variable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="image"
          href="/images/Dp/laptop.webp"
          type="image/webp"
          media="(max-width: 1535px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/images/Dp/bigscreen.webp"
          type="image/webp"
          media="(min-width: 1536px)"
          fetchPriority="high"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        {/* Schema markup — appears on every page */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(doctorSchema()) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-surface text-on-surface font-body-md overflow-x-hidden" suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: `document.querySelectorAll('[bis_skin_checked]').forEach(function(e){e.removeAttribute("bis_skin_checked")})` }} />
        <SmoothScroll>
          <div className="flex-grow">{children}</div>
        </SmoothScroll>
      </body>
      <Agentation />
    </html>
  );
}