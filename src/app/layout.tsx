import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import BackToTop from "@/components/BackToTop";

export const metadata: Metadata = {
  title: "Klinik Sehat Sentosa - Kesehatan Anda, Prioritas Kami",
  description:
    "Klinik Sehat Sentosa menyediakan layanan kesehatan lengkap dengan dokter spesialis berpengalaman dan fasilitas modern. Poli Umum, Poli Gigi, Laboratorium, dan lainnya.",
  keywords:
    "klinik, dokter, kesehatan, poli umum, poli gigi, laboratorium, medical check up, vaksinasi, Jakarta",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
        <BackToTop />
      </body>
    </html>
  );
}
