import { Geist, Geist_Mono } from "next/font/google";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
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
  title: {
    default: "Royal Wood Work | Handcrafted Furniture & Interiors",
    template: "%s | Royal Wood Work",
  },
  description:
    "Custom wooden furniture, kitchens, doors and interiors crafted by hand for your home.",
   verification: {
    google: "mq9pijpWZTFlbgYIbfV2VzdT2nDHysU3BmVHgBnFvto",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <Header />
        {children}
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
