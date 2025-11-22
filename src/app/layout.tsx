import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/ui/CustomCursor";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Apriyudha | Web3 Portfolio",
  description: "Portfolio of Apriyudha, a Web3 & Blockchain Enthusiast.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-black text-white selection:bg-red-500/30`}>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
