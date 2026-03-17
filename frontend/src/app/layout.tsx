import "./globals.css";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata = {
  title: "AI Portfolio",
  description: "Showcase of AI and Machine Learning systems, NLP tools, and RAG demos"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={inter.variable}
      style={{
        background: "#05060a",
        scrollBehavior: "smooth",
      }}
    >
      <body
        className="min-h-screen font-sans antialiased"
        style={{
          margin: 0,
          minHeight: "100vh",
          color: "#f4f7fb",
          background:
            "radial-gradient(circle at top left, rgba(139, 92, 246, 0.1), transparent 28%), radial-gradient(circle at top right, rgba(56, 189, 248, 0.08), transparent 24%), linear-gradient(180deg, #04050a 0%, #06070d 100%)",
          fontFamily: "var(--font-inter), Inter, system-ui, sans-serif",
          lineHeight: 1.6,
        }}
      >
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="w-full flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

