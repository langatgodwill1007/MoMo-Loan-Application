
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MoMo Loan Application",
  description: "Simple and secure mobile money loan application."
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
