import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-family-accent",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ghost Protocol — Proof of Humanity",
  description:
    "Adversarial proof-of-humanity: outsmart Cerberus, the machine discriminator.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="gp-cursor min-h-full" suppressHydrationWarning>
        <style dangerouslySetInnerHTML={{__html: `:root { --font-family-accent: '${spaceGrotesk.style.fontFamily}', sans-serif; --font-family-primary: '${inter.style.fontFamily}', sans-serif; }`}} />
        {children}
      </body>
    </html>
  );
}
