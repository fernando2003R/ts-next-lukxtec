import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navigation/Navbar.js";
import Footer from "@/components/navigation/Footer.js";
import ReduxProvider from "@/redux/Provider";
import DebugNavigationInterceptor from "@/components/DebugNavigationInterceptor";
import AuthGate from "@/components/auth/AuthGate";
import { Analytics } from "@vercel/analytics/react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "LUKXTEC - Plataforma Educativa",
  description: "Plataforma educativa para tests psicológicos y orientación vocacional",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <AuthGate>
          <DebugNavigationInterceptor />
          <Navbar />
          <ReduxProvider>{children}</ReduxProvider>
          <Footer />
          <Analytics />
        </AuthGate>
      </body>
    </html>
  );
}
