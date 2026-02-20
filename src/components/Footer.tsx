"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { clinicInfo } from "@/data/clinic-data";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Youtube,
  Send,
  Heart,
} from "lucide-react";

const footerLinks = {
  layanan: [
    { href: "/layanan#poli-umum", label: "Poli Umum" },
    { href: "/layanan#poli-gigi", label: "Poli Gigi" },
    { href: "/layanan#laboratorium", label: "Laboratorium" },
    { href: "/layanan#poli-anak", label: "Poli Anak" },
    { href: "/layanan#mcu", label: "Medical Check Up" },
  ],
  perusahaan: [
    { href: "/tentang-kami", label: "Tentang Kami" },
    { href: "/dokter", label: "Tim Dokter" },
    { href: "/blog", label: "Blog Kesehatan" },
    { href: "/kontak", label: "Kontak" },
  ],
  bantuan: [
    { href: "/informasi-pasien", label: "Informasi Pasien" },
    { href: "/reservasi", label: "Reservasi Online" },
    { href: "/kontak", label: "Lokasi Klinik" },
  ],
};

const socialLinks = [
  { icon: Instagram, href: clinicInfo.socialMedia.instagram, label: "Instagram" },
  { icon: Facebook, href: clinicInfo.socialMedia.facebook, label: "Facebook" },
  { icon: Youtube, href: clinicInfo.socialMedia.youtube, label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                +
              </div>
              <span className="font-bold text-xl text-white">
                {clinicInfo.name}
              </span>
            </Link>
            <p className="text-slate-400 mb-6 max-w-sm">
              Memberikan pelayanan kesehatan terbaik dengan tenaga medis
              profesional dan fasilitas modern untuk kesehatan Anda dan keluarga.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-teal-400" />
                <span className="text-sm">{clinicInfo.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-teal-400" />
                <span className="text-sm">{clinicInfo.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-teal-400" />
                <span className="text-sm">{clinicInfo.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-teal-400" />
                <span className="text-sm">Buka 24 Jam (UGD)</span>
              </div>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h3 className="font-semibold text-white mb-4">Layanan</h3>
            <ul className="space-y-3">
              {footerLinks.layanan.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-teal-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Perusahaan</h3>
            <ul className="space-y-3">
              {footerLinks.perusahaan.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-teal-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Bantuan</h3>
            <ul className="space-y-3">
              {footerLinks.bantuan.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-teal-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-12 border-t border-slate-800">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="font-semibold text-white mb-1">
                Newsletter Kesehatan
              </h3>
              <p className="text-sm text-slate-400">
                Dapatkan tips kesehatan terbaru langsung di email Anda.
              </p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <Input
                type="email"
                placeholder="Email Anda"
                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 w-full md:w-64"
              />
              <Button className="bg-teal-600 hover:bg-teal-700 text-white px-6">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-slate-800" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="text-sm text-slate-400 flex items-center gap-1">
            © {new Date().getFullYear()} {clinicInfo.name}. Made with
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            for healthy life
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-slate-400 hover:bg-teal-600 hover:text-white transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
