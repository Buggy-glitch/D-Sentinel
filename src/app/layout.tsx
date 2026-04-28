import type { Metadata } from "next";
import { Inter, Roboto_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const robotoMono = Roboto_Mono({ subsets: ["latin"], variable: "--font-roboto-mono" });

export const metadata: Metadata = {
  title: "D-SENTINEL | Risk Map Dashboard",
  description: "AI-powered disaster mitigation system for Indonesia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={cn(
          inter.variable,
          robotoMono.variable,
          "min-h-screen bg-background font-sans antialiased overflow-hidden"
        )}
      >
        <div className="relative flex h-screen w-full">
          {/* Subtle Global Background Glows */}
          <div className="fixed -top-[10%] -left-[10%] h-[40%] w-[40%] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
          <div className="fixed -bottom-[10%] -right-[10%] h-[40%] w-[40%] rounded-full bg-danger/5 blur-[120px] pointer-events-none" />
          
          <main className="relative flex-1 flex flex-col overflow-hidden">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
