import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kydo",
  description: "Kydo is on the executive team at Eigen Labs. Selected work in Ethereum, AI inference, and open science.",
  metadataBase: new URL("https://kydo.sh"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
