import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const outfit = localFont({
  src: "./fonts/outfit-variable.woff2",
  variable: "--font-outfit",
  weight: "100 900",
  display: "swap",
});

const fraunces = localFont({
  src: [
    {
      path: "./fonts/fraunces-normal-variable.woff2",
      style: "normal",
      weight: "100 900",
    },
    {
      path: "./fonts/fraunces-italic-variable.woff2",
      style: "italic",
      weight: "100 900",
    },
  ],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mel's Lux Hairs | Premium Wigs & Luxury Hair",
  description:
    "Shop premium wigs and luxury hair units at Mel's Lux Hairs — soft textures, clean installs, and confidence in every strand.",
  icons: {
    icon: "/images/mel's-logo.PNG",
    apple: "/images/mel's-logo.PNG",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans text-cocoa">
        {children}
      </body>
    </html>
  );
}
