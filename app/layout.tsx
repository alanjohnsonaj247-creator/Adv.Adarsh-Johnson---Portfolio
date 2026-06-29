import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Adarsh Johnson | Advocate | Gallant Lexis LLP",
  description: "Official portfolio of Adarsh Johnson, a practicing Advocate at Gallant Lexis LLP. Specializing in Civil Litigation, Constitutional Law, Administrative Law, and Labour Law before the Hon'ble High Court and District Courts.",
  keywords: [
    "Adarsh Johnson",
    "Advocate",
    "Gallant Lexis LLP",
    "Advocate Portfolio",
    "Kerala High Court",
    "District Court Thiruvananthapuram",
    "Legal Research",
    "Civil Litigation",
    "Constitutional Law",
    "Administrative Law",
    "Labour Law",
    "Lawyer Portfolio",
  ],
  authors: [{ name: "Adarsh Johnson" }],
  creator: "Adarsh Johnson",
  openGraph: {
    title: "Adarsh Johnson | Advocate Portfolio",
    description: "Dedicated legal professional committed to justice, integrity, and excellence in legal advocacy. Representing clients before the Hon'ble High Court and District Courts.",
    type: "website",
    locale: "en_IN",
    siteName: "Adarsh Johnson Portfolio",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased text-charcoal bg-white selection:bg-primary/10 selection:text-primary">
        {children}
      </body>
    </html>
  );
}
