import type { Metadata } from "next";
import { Google_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { CustomCursor } from "@/components/animations/CustomCursor";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { ToastContainer } from "@/components/ui/ToastContainer";

const googleSans = Google_Sans({
  variable: "--font-google-sans",
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  axes: ["opsz", "GRAD"],
});

export const metadata: Metadata = {
  title: "NOIR — Taste Beyond Ordinary | Culinary Atelier & Ordering",
  description:
    "Exceptional flavours. Fresh ingredients. Unforgettable experiences. Delivered to your doorstep.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${googleSans.variable} dark`}>
      <body className="min-h-screen bg-[#0B0B0A] text-[#F7F3EC] antialiased selection:bg-[#FF6633] selection:text-[#0B0B0A]">
        <SmoothScrollProvider>
          <ScrollProgress />
          <CustomCursor />
          {children}
          <ToastContainer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
