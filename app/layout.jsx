import { Karla, Petrona } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const petrona = Petrona({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-petrona",
});

const karla = Karla({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-karla",
});

export const metadata = {
  title: "Balika Store",
  description:
    "Balika e-commerce storefront for sarees, fabrics, apparels, and lifestyle products.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${petrona.variable} ${karla.variable}`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
