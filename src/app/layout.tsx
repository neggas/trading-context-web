import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "providers/Providers";
import Header from "uikit/components/Header";
import Footer from "uikit/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Trading Journal",
  description: "Documenting the journey of a trader.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Providers>
          <Header />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
