import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Benu's Naturals | Millet Factory Outlet & Organic Care",
  description:
    "Benu's Naturals offers unpolished millets, traditional grains, and organic gel products including rosemary, beetroot, papaya, aloe vera, cucumber, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
