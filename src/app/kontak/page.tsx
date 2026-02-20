"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { clinicInfo } from "@/data/clinic-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  AlertCircle,
  Navigation,
  ExternalLink,
} from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    label: "Alamat",
    content: clinicInfo.address,
    isLink: false,
  },
  {
    icon: Phone,
    label: "Telepon",
    content: clinicInfo.phone,
    href: `tel:${clinicInfo.phone}`,
    isLink: true,
  },
  {
    icon: Mail,
    label: "WhatsApp",
    content: `+${clinicInfo.whatsapp}`,
    href: `https://wa.me/${clinicInfo.whatsapp}`,
    isLink: true,
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    content: clinicInfo.email,
    href: `mailto:${clinicInfo.email}`,
    isLink: true,
  },
];

export default function KontakPage() {
  return (
    <>
      {/* Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-900 via-teal-800 to-teal-600 text-white py-20 lg:py-28">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-teal-400/20 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-2 text-sm text-teal-100 mb-4"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Beranda
            </Link>
            <span>/</span>
            <span>Kontak</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold mb-6"
          >
            Kontak & Lokasi
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-teal-100 max-w-2xl mx-auto"
          >
            Kami siap melayani Anda. Hubungi atau kunjungi klinik kami
          </motion.p>
        </div>

        {/* Wave Separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full"
          >
            <path
              d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* Emergency Banner */}
      <section className="pt-8 pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="bg-gradient-to-r from-red-500 to-red-600 text-white border-0 overflow-hidden">
              <CardContent className="p-6 lg:p-8">
                <div className="flex flex-col lg:flex-row items-center gap-6 text-center lg:text-left">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <AlertCircle className="w-8 h-8" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-1">
                      Butuh Pertolongan Darurat?
                    </h3>
                    <p className="text-red-100">
                      Unit Gawat Darurat (UGD) kami beroperasi 24 jam setiap hari
                    </p>
                  </div>
                  <Button
                    size="lg"
                    className="bg-white text-red-600 hover:bg-red-50"
                    asChild
                  >
                    <a href={`tel:${clinicInfo.emergencyPhone}`}>
                      <Phone className="w-4 h-4 mr-2" />
                      Panggil Darurat: {clinicInfo.emergencyPhone}
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Contact Info & Map */}
      <section className="pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Badge variant="outline" className="mb-4 text-teal-600 border-teal-200">
                <Phone className="w-3 h-3 mr-1" />
                Informasi Kontak
              </Badge>
              <h2 className="text-2xl font-bold mb-6">Hubungi Kami</h2>

              <div className="space-y-4 mb-8">
                {contactInfo.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 5 }}
                    className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors"
                  >
                    <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-teal-600" />
                    </div>
                    <div className="flex-1">
                      <span className="text-sm text-muted-foreground block mb-1">
                        {item.label}
                      </span>
                      {item.isLink ? (
                        <a
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noopener noreferrer" : undefined}
                          className="font-medium text-teal-600 hover:underline"
                        >
                          {item.content}
                        </a>
                      ) : (
                        <span className="font-medium">{item.content}</span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Operating Hours */}
              <Badge variant="outline" className="mb-4 text-teal-600 border-teal-200">
                <Clock className="w-3 h-3 mr-1" />
                Jam Operasional
              </Badge>
              <Card>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Hari</TableHead>
                        <TableHead>Jam Buka</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {clinicInfo.operationalHours.map((oh, i) => (
                        <TableRow key={i}>
                          <TableCell className="font-medium">{oh.day}</TableCell>
                          <TableCell>{oh.hours}</TableCell>
                        </TableRow>
                      ))}
                      <TableRow className="bg-red-50/50">
                        <TableCell className="font-medium text-red-600">
                          UGD
                        </TableCell>
                        <TableCell className="text-red-600 font-semibold">
                          {clinicInfo.igdHours}
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <div className="flex flex-wrap gap-3 mt-6">
                <Button className="bg-teal-600 hover:bg-teal-700" asChild>
                  <a href={`tel:${clinicInfo.phone}`}>
                    <Phone className="w-4 h-4 mr-2" />
                    Telepon
                  </a>
                </Button>
                <Button
                  className="bg-[#25D366] hover:bg-[#128C7E]"
                  asChild
                >
                  <a
                    href={`https://wa.me/${clinicInfo.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </Button>
                <Button variant="outline" className="border-teal-200 text-teal-600 hover:bg-teal-50" asChild>
                  <a href={`mailto:${clinicInfo.email}`}>
                    <Mail className="w-4 h-4 mr-2" />
                    Email
                  </a>
                </Button>
              </div>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Badge variant="outline" className="mb-4 text-teal-600 border-teal-200">
                <Navigation className="w-3 h-3 mr-1" />
                Lokasi Klinik
              </Badge>
              <h2 className="text-2xl font-bold mb-6">Kunjungi Kami</h2>

              <Card className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="aspect-video bg-slate-100">
                    <iframe
                      src={clinicInfo.googleMapsEmbed}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Lokasi Klinik Sehat Sentosa"
                      className="w-full h-full border-0"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="mt-4">
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-teal-600" />
                    Petunjuk Arah
                  </h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Klinik kami terletak di pusat kota, mudah dijangkau dari
                    berbagai arah. Tersedia area parkir yang luas untuk mobil dan
                    motor.
                  </p>
                  <Button
                    variant="outline"
                    className="border-teal-200 text-teal-600 hover:bg-teal-50"
                    asChild
                  >
                    <a
                      href="https://maps.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Buka di Google Maps
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
