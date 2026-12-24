import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Hashel Car Sales LTD | Japanese Import Specialists",
  description:
    "Verified Japanese imports, low-mileage used cars and flagship models. Browse this month's offers or book a viewing at Hashel Car Sales LTD.",
};

export const viewport = {
  themeColor: "#fafaf9",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
