import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FortuneSheet Demo",
  description: "FortuneSheet with Excel import/export",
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
