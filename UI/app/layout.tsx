import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"]
});

export const metadata: Metadata = {
  title: "aceGOLD - Gold-Backed Digital Assets on Sui Blockchain",
  description: "Experience the future of gold-backed tokens on Sui blockchain. Seamlessly convert USDC to aceGOLD, make instant payments, and enjoy the stability of gold with the speed of blockchain technology.",
  keywords: ["aceGOLD", "Sui blockchain", "gold-backed tokens", "cryptocurrency", "USDC", "DeFi", "digital gold"],
  authors: [{ name: "aceGOLD" }],
  openGraph: {
    title: "aceGOLD - Gold-Backed Digital Assets",
    description: "The future of gold-backed tokens on Sui blockchain",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${jakarta.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}