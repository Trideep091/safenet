import type { Metadata } from "next";
import "./globals.css";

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
      <body className="bg-[#F3EFE6] text-[#1C1B18] font-sans antialiased min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
