import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "../../components/Sidebar";
import Footer from "../../components/Footer";
import { AuthProvider } from "../context/AuthContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "IMAGETEXT — Image to prompt generator",
  description: "Turn images into creative prompts using AI — IMAGETEXT",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-full text-slate-200">
        {/* Ambient glow backdrop */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 overflow-hidden bg-black"
        >
          <div className="absolute -left-32 -top-32 h-[30rem] w-[30rem] rounded-full bg-violet-600/25 blur-3xl" />
          <div className="absolute -right-32 top-1/3 h-[34rem] w-[34rem] rounded-full bg-fuchsia-600/20 blur-3xl" />
          <div className="absolute -bottom-40 left-1/4 h-[28rem] w-[28rem] rounded-full bg-purple-600/15 blur-3xl" />
        </div>

        <AuthProvider>
          <Sidebar />

          <div className="relative flex min-h-screen flex-col lg:pl-72">
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}

