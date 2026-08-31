import type { Metadata } from "next";
import { Source_Serif_4, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getAllCategories } from "@/lib/data";

const editorialSerif = Source_Serif_4({
  variable: "--font-editorial",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const interSans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://themeridian.example"),
  title: {
    default: "The Meridian — Independent Daily News",
    template: "%s | The Meridian",
  },
  description:
    "The Meridian is an independent daily newspaper covering business, finance, travel, investigations, lifestyle and law.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const categories = getAllCategories();

  return (
    <html
      lang="en"
      className={`${editorialSerif.variable} ${interSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink font-sans">
        <Header categories={categories} />
        <main className="flex-1">{children}</main>
        <Footer categories={categories} />
      </body>
    </html>
  );
}
