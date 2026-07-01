import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Navbar from "@/app/components/Navbar";
import "@/app/globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Victor Nwaokobia | Portfolio & Ledger",
  description: "Software Developer Portfolio and Technical Writing Engine",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${geist.className} bg-zinc-950 text-zinc-50 antialiased min-h-screen flex flex-col`}>
        <Navbar/>
        <main className="flex-grow">{children}</main>
      </body>
    </html>
  );
}