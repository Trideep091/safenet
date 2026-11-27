import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

export const metadata: Metadata = {
  title: "SafeNet: Incident Response and Scam Detection for Indian Users",
  description:
    "Free public-interest scam verification for Indian citizens. Check SMS, WhatsApp messages, emails, suspicious links, QR codes, and Android APKs.",
  manifest: "/manifest.json",
  icons: {
    icon: "/icon-192.png",
    apple: "/icon-192.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#F3EFE6] dark:bg-[#181715] text-[#1C1B18] dark:text-[#EDE8DF] font-sans antialiased min-h-screen flex flex-col transition-colors duration-150">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
