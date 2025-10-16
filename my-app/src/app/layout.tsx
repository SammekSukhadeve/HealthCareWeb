import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppThemeProvider } from "@/components/AppThemeProvider";
import { AuthProvider } from "@/components/AuthContext";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MediCare - AI-Powered Healthcare Platform",
  description:
    "Revolutionizing healthcare access with AI-powered recommendations. Find trusted providers, book appointments instantly, and take control of your health journey.",
  keywords: [
    "healthcare",
    "AI",
    "medical appointments",
    "doctors",
    "hospitals",
    "telemedicine",
  ],
  authors: [{ name: "MediCare Team" }],
  openGraph: {
    title: "MediCare - AI-Powered Healthcare Platform",
    description:
      "Revolutionizing healthcare access with AI-powered recommendations.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthProvider>
          <AppThemeProvider>
            {children}
            <Toaster />
          </AppThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
