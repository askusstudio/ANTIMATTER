import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Layout/Sidebar";
import { Topbar } from "@/components/Layout/Topbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ANTIMATTER | Business Operating System",
  description: "Complete Business Operating System designed for agencies, service businesses, startups, and growing companies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <div style={{ display: "flex", minHeight: "100vh" }}>
          <Sidebar />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
            <Topbar />
            <main style={{ flex: 1, padding: "2rem", overflowY: "auto" }}>
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
