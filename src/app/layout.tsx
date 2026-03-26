import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Libre_Baskerville } from "next/font/google";



export const metadata: Metadata = {
  title: 'Kapsalon Babylon Drachten - Premium Barber Experience',
  description: 'Ontdek Kapsalon Babylon in Drachten voor strakke kapsels, perfecte fades en baardwerk. Ervaar vakmanschap, gastvrijheid en een relaxte sfeer.',
  keywords: ["kapsalon drachten, barber drachten, fade specialist, baard trimmen, heren knippen, premium kapper drachten, kapsalon babylon"],
  openGraph: {
    "title": "Kapsalon Babylon Drachten - Premium Barber Experience",
    "description": "Dé barber van Drachten waar vakmanschap en gastvrijheid samenkomen voor de perfecte look.",
    "url": "https://www.kapsalonbabylon-drachten.nl",
    "siteName": "Kapsalon Babylon",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/young-man-barber-shop-after-getting-haircut_23-2149186527.jpg",
        "alt": "Barber cutting hair in a luxurious barbershop"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Kapsalon Babylon Drachten - Premium Barber Experience",
    "description": "Dé barber van Drachten waar vakmanschap en gastvrijheid samenkomen voor de perfecte look.",
    "images": [
      "http://img.b2bpic.net/free-photo/young-man-barber-shop-after-getting-haircut_23-2149186527.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  weight: ["400", "700"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${libreBaskerville.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
