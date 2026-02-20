"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { services, doctors, testimonials, clinicInfo } from "@/data/clinic-data";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Stethoscope,
  Calendar,
  Phone,
  ArrowRight,
  Star,
  Clock,
  Shield,
  Heart,
  Activity,
  Users,
  Award,
} from "lucide-react";

const stats = [
  { number: "15+", label: "Tahun Pengalaman", icon: Clock },
  { number: "50K+", label: "Pasien Terlayani", icon: Users },
  { number: "20+", label: "Dokter Spesialis", icon: Stethoscope },
  { number: "8", label: "Layanan Tersedia", icon: Activity },
];

const features = [
  {
    icon: Shield,
    title: "Terpercaya",
    description: "Klinik berlisensi resmi dengan standar kesehatan tertinggi",
  },
  {
    icon: Heart,
    title: "Pelayanan Prima",
    description: "Fokus pada kenyamanan dan kepuasan pasien",
  },
  {
    icon: Award,
    title: "Dokter Berpengalaman",
    description: "Tim medis profesional dan berpengalaman",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-900 via-teal-800 to-teal-600 text-white">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-teal-400/20 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-6 bg-white/10 text-white hover:bg-white/20 border-0">
                <Star className="w-3 h-3 mr-1 fill-yellow-400 text-yellow-400" />
                Klinik Terpercaya Sejak 2010
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Kesehatan Anda{" "}
                <span className="text-teal-200">Prioritas Utama</span> Kami
              </h1>
              <p className="text-lg sm:text-xl text-teal-100 mb-8 max-w-xl">
                Klinik Sehat Sentosa hadir dengan tenaga medis profesional dan
                fasilitas modern untuk memberikan pelayanan kesehatan terbaik.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  className="bg-amber-500 hover:bg-amber-600 text-white font-semibold"
                  asChild
                >
                  <Link href="/reservasi">
                    <Calendar className="mr-2 h-5 w-5" />
                    Buat Janji Temu
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10"
                  asChild
                >
                  <Link href="/layanan">
                    Lihat Layanan
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-amber-400 rounded-3xl blur-2xl opacity-30" />
                <Card className="relative bg-white/10 backdrop-blur-lg border-white/20">
                  <CardContent className="p-8">
                    <div className="grid grid-cols-2 gap-4">
                      {stats.map((stat, index) => (
                        <motion.div
                          key={stat.label}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.4 + index * 0.1 }}
                          className="text-center p-4 bg-white/10 rounded-xl"
                        >
                          <stat.icon className="w-8 h-8 mx-auto mb-2 text-teal-200" />
                          <div className="text-3xl font-bold">{stat.number}</div>
                          <div className="text-sm text-teal-100">{stat.label}</div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </div>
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

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full border-0 shadow-soft hover:shadow-card transition-shadow duration-300">
                  <CardContent className="p-6 text-center">
                    <div className="w-14 h-14 mx-auto mb-4 bg-teal-50 rounded-2xl flex items-center justify-center">
                      <feature.icon className="w-7 h-7 text-teal-600" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4 text-teal-600 border-teal-200">
              Layanan Kami
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Layanan Kesehatan Lengkap
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Kami menyediakan berbagai layanan kesehatan untuk memenuhi
              kebutuhan medis Anda dan keluarga
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.slice(0, 8).map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Link href={`/layanan#${service.id}`}>
                  <Card className="h-full cursor-pointer group hover:border-teal-200 hover:shadow-soft transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="w-12 h-12 mb-4 bg-gradient-to-br from-teal-50 to-teal-100 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                        {service.icon}
                      </div>
                      <h3 className="font-semibold mb-2 group-hover:text-teal-600 transition-colors">
                        {service.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {service.shortDesc}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button variant="outline" className="border-teal-200 text-teal-600 hover:bg-teal-50" asChild>
              <Link href="/layanan">
                Lihat Semua Layanan
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4 text-teal-600 border-teal-200">
              Tim Medis
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Dokter Spesialis Andalan
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Didukung oleh dokter-dokter berpengalaman yang siap memberikan
              perawatan terbaik
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {doctors.slice(0, 3).map((doctor, index) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full overflow-hidden group hover:shadow-card transition-shadow duration-300">
                  <div className="aspect-square bg-gradient-to-br from-teal-50 to-slate-100 flex items-center justify-center text-6xl">
                    👨‍⚕️
                  </div>
                  <CardContent className="p-6">
                    <Badge className="mb-2 bg-teal-50 text-teal-700 hover:bg-teal-100 border-0">
                      {doctor.specialty}
                    </Badge>
                    <h3 className="text-lg font-semibold mb-1">{doctor.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {doctor.experience}
                    </p>
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <Link href="/reservasi">Buat Janji</Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button variant="outline" className="border-teal-200 text-teal-600 hover:bg-teal-50" asChild>
              <Link href="/dokter">
                Lihat Semua Dokter
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4 text-teal-600 border-teal-200">
              Testimoni
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Apa Kata Pasien Kami
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Kepuasan pasien adalah prioritas utama kami
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full border-0 shadow-soft">
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < testimonial.rating
                              ? "fill-amber-400 text-amber-400"
                              : "text-slate-200"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-4 italic">
                      &ldquo;{testimonial.text}&rdquo;
                    </p>
                    <Separator className="mb-4" />
                    <div className="font-semibold">{testimonial.name}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="border-0 shadow-card overflow-hidden">
              <div className="grid md:grid-cols-2">
                <div className="p-8 md:p-12 bg-gradient-to-br from-teal-600 to-teal-700 text-white flex flex-col justify-center">
                  <h2 className="text-3xl font-bold mb-4">
                    Butuh Konsultasi?
                  </h2>
                  <p className="text-teal-100 mb-6">
                    Jangan tunda kesehatan Anda. Buat janji temu sekarang atau
                    hubungi kami langsung.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Button
                      className="bg-amber-500 hover:bg-amber-600 text-white"
                      asChild
                    >
                      <Link href="/reservasi">
                        <Calendar className="mr-2 h-4 w-4" />
                        Buat Janji
                      </Link>
                    </Button>
                    <Button
                      variant="outline"
                      className="border-white/30 text-white hover:bg-white/10"
                      asChild
                    >
                      <Link href={`https://wa.me/${clinicInfo.whatsapp}`} target="_blank">
                        <Phone className="mr-2 h-4 w-4" />
                        Chat WhatsApp
                      </Link>
                    </Button>
                  </div>
                </div>
                <div className="hidden md:flex items-center justify-center bg-slate-50">
                  <div className="text-center p-12">
                    <div className="w-32 h-32 mx-auto mb-6 bg-teal-100 rounded-full flex items-center justify-center text-6xl">
                      🏥
                    </div>
                    <h3 className="text-xl font-semibold text-teal-800">
                      {clinicInfo.name}
                    </h3>
                    <p className="text-muted-foreground">
                      {clinicInfo.tagline}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </>
  );
}
