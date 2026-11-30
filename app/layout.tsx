
import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Free Coaching Scheme for Civil Services | HNBGU",
  description:
    "Free Coaching Scheme for Civil Services, Hemvati Nandan Bahuguna Garhwal University.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
