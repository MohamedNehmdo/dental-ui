import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dental UI",
  description: "Dental website + quiz flow",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}