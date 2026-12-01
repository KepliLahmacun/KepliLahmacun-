import type { Metadata } from "next";
import { Cinzel, Oswald, Courier_Prime, JetBrains_Mono, Inter } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const courierPrime = Courier_Prime({
  variable: "--font-courier-prime",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "KARARGAH // HOI4 Mod Arşivi & Komuta Merkezi",
  description:
    "Hearts of Iron IV alternatif tarih ve Türkiye odaklı 6 modluk interaktif karargah arşivi: Sevr'den Doğan Trabzon, 12 Eylül 1980, Turkey Eclipse ve daha fazlası.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      className={`dark ${cinzel.variable} ${oswald.variable} ${courierPrime.variable} ${jetbrainsMono.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0d0f0e] text-[#e6e2d8] font-sans selection:bg-[#c5a059]/30 selection:text-[#f5e6c4]">
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}
