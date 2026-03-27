import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata = {
  title: "Undangan Tasyakuran Aqiqah - Nuha Boa Badiya",
  description: "Syukuran Aqiqah Putri Kami: Nuha Boa Badiya",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${playfair.variable} ${inter.variable} font-sans bg-[#F8F9F5] text-slate-800`}>
        {children}
      </body>
    </html>
  );
}