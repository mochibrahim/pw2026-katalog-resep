
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AppNavbar from "../components/layout/AppNavbar.js";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Katalog Resep",
  description:
    "Temukan berbagai inspirasi resep makanan dan pelajari cara membuatnya.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AppNavbar />
        {children}
      </body>
    </html>
  );
}
