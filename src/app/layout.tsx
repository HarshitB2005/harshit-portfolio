import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Harshit Bhatia — Full-Stack Developer | Creative Engineer",
  description:
    "Full-Stack Developer & Creative Technologist crafting fast, immersive, and motion-driven digital products.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-[#050505] text-[#f5f5f5] font-[family-name:var(--font-inter)] antialiased selection:bg-white selection:text-black">
        {children}
      </body>
    </html>
  );
}