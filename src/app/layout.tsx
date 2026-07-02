import type { Metadata } from "next";
import { Manrope, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { Toaster } from "@/components/ui/sonner";

// Body & UI — refined geometric sans
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

// Headings — elegant high-end serif
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Estate — Premium Real Estate",
    template: "%s · Estate",
  },
  description:
    "Premium properties, trusted agents, and a seamless buying experience. Find your dream home with Estate.",
  keywords: [
    "real estate",
    "luxury homes",
    "properties for sale",
    "dream home",
    "premium real estate",
  ],
  openGraph: {
    title: "Estate — Premium Real Estate",
    description:
      "Premium properties, trusted agents, and a seamless buying experience.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
