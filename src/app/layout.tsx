import type { Metadata } from "next";
import { Cinzel, Playfair_Display, Great_Vibes, Poppins } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: ["400"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Wedding Invitation: Arshad & Najiya",
  description: "Assalamu Alaikum. We warmly invite you to share our joy as we celebrate the wedding of Arshad ❤️ Najiya on 13 September 2026 at Ragamalika Auditorium. Please join us and bless our union.",
  openGraph: {
    title: "Wedding Invitation: Arshad & Najiya",
    description: "Together with their families, Arshad & Najiya invite you to celebrate their wedding.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${playfair.variable} ${greatVibes.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F8F7F2]">
        {children}
      </body>
    </html>
  );
}
