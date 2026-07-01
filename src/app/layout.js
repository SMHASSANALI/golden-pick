import { Geist, Geist_Mono } from "next/font/google";
import MotionProvider from "./components/MotionProvider";
import { SITE_URL } from "./lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Goldenpick | Florida Home Services",
    template: "%s",
  },
  description:
    "Locksmith, Garage Door, Doors & Windows, and Cleaning services across Florida. 24/7 emergency response and free estimates.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
