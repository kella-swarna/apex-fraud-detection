import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "APEX – Fraud Intelligence System",
  description: "Real-time Authorized Push Payment (APP) fraud detection for bank analysts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body className={`${inter.className} bg-[#F4F5F7] text-[#1A202C]`}>
        <div className="hidden max-xl:flex fixed inset-0 z-[100] bg-[#1C2B3A] text-white flex-col items-center justify-center p-10 text-center">
          <h1 className="text-2xl font-bold mb-4">Desktop Access Only</h1>
          <p className="opacity-70 max-w-xs">APEX – Fraud Intelligence System requires a minimum resolution of 1280px for analyst operations.</p>
        </div>
        <div className="max-xl:hidden">
          {children}
        </div>
      </body>
    </html>
  );
}
