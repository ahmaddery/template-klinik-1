"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { certifications, facilityImages } from "@/data/clinic-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Building2,
  Target,
  Eye,
  Award,
  ImageIcon,
  ArrowRight,
  Heart,
  Users,
  Sparkles,
} from "lucide-react";

const milestones = [
  { year: "2010", title: "Pendirian", desc: "Klinik Sehat Sentosa didirikan oleh dr. Ahmad Surya" },
  { year: "2015", title: "Perluasan", desc: "Penambahan layanan spesialis dan fasilitas baru" },
  { year: "2020", title: "Akreditasi", desc: "Mendapat akreditasi nasional klinik utama" },
  { year: "2024", title: "Inovasi", desc: "Integrasi teknologi telemedicine" },
];

export default function TentangKamiPage() {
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
            <span>Tentang Kami</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold mb-6"
          >
            Tentang Klinik Sehat Sentosa
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-teal-100 max-w-2xl mx-auto"
          >
            Mengenal lebih dekat komitmen kami dalam pelayanan kesehatan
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

      {/* History Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Badge variant="outline" className="mb-4 text-teal-600 border-teal-200">
                <Building2 className="w-3 h-3 mr-1" />
                Sejarah Kami
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Berdiri Sejak Tahun 2010
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Klinik Sehat Sentosa didirikan pada tahun 2010 oleh dr. Ahmad Surya, Sp.PD
                  dengan visi menyediakan layanan kesehatan berkualitas yang terjangkau bagi
                  masyarakat. Berawal dari sebuah praktik kecil dengan 2 ruang periksa, kini
                  klinik kami telah berkembang menjadi fasilitas kesehatan lengkap dengan
                  berbagai layanan spesialisasi.
                </p>
                <p>
                  Selama lebih dari 15 tahun beroperasi, kami telah melayani lebih dari 50.000
                  pasien dan terus berkomitmen untuk meningkatkan kualitas pelayanan serta
                  menghadirkan teknologi medis terkini demi kesembuhan dan kenyamanan pasien.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-8">
                {[
                  { number: "15+", label: "Tahun" },
                  { number: "50K+", label: "Pasien" },
                  { number: "25+", label: "Staff" },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-3xl font-bold text-teal-600">{stat.number}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Timeline */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-teal-200 to-teal-600" />
              <div className="space-y-8">
                {milestones.map((milestone, i) => (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="relative pl-20"
                  >
                    <div className="absolute left-0 w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg">
                      {milestone.year}
                    </div>
                    <Card className="hover:shadow-soft transition-shadow">
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-lg">{milestone.title}</h3>
                        <p className="text-sm text-muted-foreground">{milestone.desc}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Visi Misi Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Badge variant="outline" className="mb-4 text-teal-600 border-teal-200">
                <Target className="w-3 h-3 mr-1" />
                Visi & Misi
              </Badge>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl font-bold mb-4"
            >
              Komitmen Kami untuk Kesehatan Anda
            </motion.h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="w-20 h-1 bg-gradient-to-r from-teal-500 to-teal-600 mx-auto rounded-full"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Visi */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Card className="h-full hover:shadow-card transition-all duration-300 group">
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-gradient-to-br from-teal-50 to-teal-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Eye className="w-7 h-7 text-teal-600" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Visi</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Menjadi klinik kesehatan terdepan dan terpercaya yang memberikan
                    pelayanan medis berkualitas tinggi, inovatif, dan terjangkau bagi
                    seluruh lapisan masyarakat.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Misi */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Card className="h-full hover:shadow-card transition-all duration-300 group">
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-gradient-to-br from-amber-50 to-amber-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Sparkles className="w-7 h-7 text-amber-600" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Misi</h3>
                  <ul className="space-y-3">
                    {[
                      "Memberikan pelayanan kesehatan yang bermutu, profesional, dan berorientasi pada keselamatan pasien",
                      "Mengembangkan sumber daya manusia medis yang kompeten dan berdedikasi tinggi",
                      "Menyediakan fasilitas dan teknologi medis modern untuk diagnosis dan pengobatan yang akurat",
                      "Menjalin kemitraan dengan berbagai pihak untuk memperluas akses kesehatan masyarakat",
                      "Melakukan edukasi kesehatan secara berkelanjutan kepada masyarakat",
                    ].map((item, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="flex items-start gap-3 text-muted-foreground"
                      >
                        <span className="w-1.5 h-1.5 bg-teal-500 rounded-full mt-2 flex-shrink-0" />
                        <span className="text-sm">{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Badge variant="outline" className="mb-4 text-teal-600 border-teal-200">
                <Heart className="w-3 h-3 mr-1" />
                Nilai-Nilai Kami
              </Badge>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl font-bold mb-4"
            >
              Prinsip yang Kami Junjung
            </motion.h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Heart, title: "Kasih", desc: " Melayani dengan empati dan kepedulian" },
              { icon: Award, title: "Integritas", desc: "Jujur dan profesional dalam setiap tindakan" },
              { icon: Users, title: "Kolaborasi", desc: "Bekerja sama untuk hasil terbaik" },
              { icon: Sparkles, title: "Inovasi", desc: "Terus berkembang dengan teknologi" },
            ].map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full text-center hover:shadow-soft transition-all duration-300 group">
                  <CardContent className="p-6">
                    <div className="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-teal-50 to-teal-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <value.icon className="w-7 h-7 text-teal-600" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Badge variant="outline" className="mb-4 text-teal-600 border-teal-200">
                <ImageIcon className="w-3 h-3 mr-1" />
                Fasilitas
              </Badge>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl font-bold mb-4"
            >
              Galeri Fasilitas Klinik
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground max-w-2xl mx-auto"
            >
              Fasilitas modern dan nyaman untuk kenyamanan pasien
            </motion.p>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="w-20 h-1 bg-gradient-to-r from-teal-500 to-teal-600 mx-auto mt-6 rounded-full"
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilityImages.map((item, i) => {
              const icons = ["🛋️", "🩺", "🔬", "🦷", "💊", "📺"];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Card className="overflow-hidden group hover:shadow-card transition-all duration-300">
                    <CardContent className="p-0">
                      <div className="aspect-video bg-gradient-to-br from-teal-50 to-slate-100 flex items-center justify-center text-6xl relative overflow-hidden">
                        <motion.span
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.05, type: "spring", stiffness: 200 }}
                          className="group-hover:scale-110 transition-transform duration-300"
                        >
                          {icons[i] || "🏥"}
                        </motion.span>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-center">{item.alt}</h3>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Badge variant="outline" className="mb-4 text-teal-600 border-teal-200">
                <Award className="w-3 h-3 mr-1" />
                Akreditasi
              </Badge>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl font-bold mb-4"
            >
              Sertifikasi & Penghargaan
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground max-w-2xl mx-auto"
            >
              Kualitas pelayanan kami diakui secara resmi
            </motion.p>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="w-20 h-1 bg-gradient-to-r from-teal-500 to-teal-600 mx-auto mt-6 rounded-full"
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, i) => {
              const icons = ["🏆", "🌟", "📜", "🤝"];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="h-full text-center hover:shadow-card transition-all duration-300 group hover:border-teal-200">
                    <CardContent className="p-6">
                      <motion.div
                        className="text-5xl mb-4 group-hover:scale-110 transition-transform"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, type: "spring", stiffness: 200 }}
                      >
                        {icons[i]}
                      </motion.div>
                      <h4 className="font-semibold mb-2">{cert.name}</h4>
                      <p className="text-sm text-muted-foreground">{cert.desc}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-teal-50 to-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Ingin Mengetahui Lebih Lanjut?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Kunjungi klinik kami atau hubungi untuk informasi lebih lanjut tentang layanan yang kami sediakan.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.98 }}>
                <Button className="bg-teal-600 hover:bg-teal-700 text-white" asChild>
                  <Link href="/kontak">Hubungi Kami</Link>
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.98 }}>
                <Button variant="outline" className="border-teal-200 text-teal-600 hover:bg-teal-50" asChild>
                  <Link href="/layanan">
                    Lihat Layanan
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
