import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";

const customFont = Playfair_Display({ subsets: ["latin"], variable: "--font-theme", weight: ["400", "700"] });

export const metadata: Metadata = { title: "LexiGraph | Lexical Network Mapping", description: "Lexical Network Mapping" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="en" className="light">
      <body className={`${customFont.variable} font-sans antialiased min-h-screen flex flex-col`} style={{ backgroundColor: '#fafafa' }}>
        {children}
      </body>
    </html>
  );
}