import { Fredoka, Quicksand } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "Happy Birthday! ✨🎂💖",
  description: "A super cute, whimsical birthday celebration website created with love for the best sister ever!",
  keywords: ["Happy Birthday", "Sister Birthday", "Celebration", "Cute Birthday Card", "Pastel Pink"],
  openGraph: {
    title: "Happy Birthday Sister! 🎂🎉✨",
    description: "A super cute pastel-themed celebration with interactive cake, candles, balloons, and sweet surprises!",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${quicksand.variable} scroll-smooth`}
    >
      <body className="font-body bg-[#FFFDF9] text-[#5A4059] antialiased min-h-screen selection:bg-pink-200 selection:text-pink-800 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
