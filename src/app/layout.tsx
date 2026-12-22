import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./noir.css";

export const metadata: Metadata = {
  title: "After the Tone",
  description:
    "A short mystery game: explore Mira Sen's lost phone to understand why she disappeared from contact.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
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
