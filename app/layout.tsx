import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Load the Inter font for a clean, modern look
const inter = Inter({ subsets: ["latin"] });

// This defines what shows up in the browser tab and Google search results
export const metadata: Metadata = {
  title: "Sunil Kumar Rao S | AI Solutions Engineer",
  description:
    "Portfolio of Sunil Kumar Rao S, an AI Solutions Engineer and Workflow Builder.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.className} bg-[#050505] text-zinc-300 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
