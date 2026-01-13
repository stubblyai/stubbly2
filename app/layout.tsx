import type { Metadata } from "next";
import "./globals.css";
import ErrorHandler from "@/components/ErrorHandler";

export const metadata: Metadata = {
  title: "Stubbly.ai - Smart Learning, Faster Progress",
  description: "Your intelligent companion for studying, summarizing, and mastering any material.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ErrorHandler />
        {children}
      </body>
    </html>
  );
}
