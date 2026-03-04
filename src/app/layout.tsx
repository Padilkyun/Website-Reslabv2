import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans"; // Import benar untuk Geist Sans
import { GeistMono } from "geist/font/mono"; // Import benar untuk Geist Mono
import "./globals.css";
import LayoutWrapper from "../components/LayoutWrapper"; // Path sesuai struktur Anda (sesuaikan jika perlu)
import { AuthProvider } from "../context/AuthContext";
import { CartProvider } from "../context/CartContext";
import { Toaster } from "react-hot-toast";

// Konfigurasi font Geist (tanpa subsets karena self-hosted, lebih cepat)
const geistSans = GeistSans;
const geistMono = GeistMono;

// Metadata yang diupdate untuk tema ResLab
export const metadata: Metadata = {
  title: {
    default: "RESLAB - Research Laboratory",
    template: "%s | ResLab",
  },
  description: "Welcome to ResLab, a premier research laboratory dedicated to innovative scientific discoveries and technological advancements.",
  keywords: ["research", "laboratory", "science", "innovation", "technology"],
  authors: [{ name: "ResLab Team" }],
  creator: "ResLab",
  themeColor: "#000000", // Sesuai tema gelap
  openGraph: {
    title: "ResLab - Research Laboratory",
    description: "Innovative research and development at ResLab.",
    url: "https://yourdomain.com", // Ganti dengan domain Anda
    siteName: "ResLab",
    images: [
      {
        url: "/reslabtrans.png", // Tambahkan image OG jika ada
        width: 1200,
        height: 630,
        alt: "ResLab Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ResLab - Research Laboratory",
    description: "Innovative research and development at ResLab.",
    images: ["/twitter-image.jpg"], // Tambahkan jika ada
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code", // Opsional
  },
  icons: {
    icon: "/reslabtrans.png",
    shortcut: "/reslabtrans.png",
    apple: "/reslabtrans.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <head>
        <link rel="icon" href="/reslabtrans.png" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-900 text-white`}
      >
        <AuthProvider>
          <CartProvider>
            <LayoutWrapper>
              <main>{children}</main> {/* Wrap children dengan <main> untuk semantik */}
            </LayoutWrapper>
          </CartProvider>
        </AuthProvider>
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
