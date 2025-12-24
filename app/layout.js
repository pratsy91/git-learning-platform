import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "./components/Navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "GitHub Mastery - Complete Learning Platform",
  description: "Master GitHub and Git from fundamentals to advanced",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="flex">
          <Navigation />
          <main className="flex-1 ml-64 min-h-screen bg-white dark:bg-zinc-950">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
