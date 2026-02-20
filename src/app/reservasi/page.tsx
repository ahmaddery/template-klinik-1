"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { clinicInfo, services, doctors } from "@/data/clinic-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import {
  Calendar,
  ClipboardList,
  CheckCircle,
  User,
  Phone,
  Stethoscope,
  UserCircle,
  FileText,
  Send,
  RotateCcw,
  MessageCircle,
} from "lucide-react";

const steps = [
  {
    number: "1",
    title: "Isi Formulir",
    desc: "Lengkapi formulir di bawah ini dengan data diri dan keluhan Anda.",
    icon: ClipboardList,
  },
  {
    number: "2",
    title: "Konfirmasi Admin",
    desc: "Admin kami akan menghubungi Anda via WhatsApp dalam waktu maksimal 30 menit.",
    icon: MessageCircle,
  },
  {
    number: "3",
    title: "Kunjungi Klinik",
    desc: "Datang ke klinik sesuai jadwal yang telah dikonfirmasi. Bawa identitas diri Anda.",
    icon: CheckCircle,
  },
];

export default function ReservasiPage() {
  const [formData, setFormData] = useState({
    nama: "",
    whatsapp: "",
    poli: "",
    dokter: "",
    tanggal: "",
    keluhan: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmitWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();

    const message = encodeURIComponent(
      `Halo, saya ingin mendaftar untuk konsultasi.\n\n` +
        `Nama: ${formData.nama}\n` +
        `No. WhatsApp: ${formData.whatsapp}\n` +
        `Poli: ${formData.poli}\n` +
        `Dokter: ${formData.dokter}\n` +
        `Tanggal Kunjungan: ${formData.tanggal}\n` +
        `Keluhan: ${formData.keluhan}`
    );

    window.open(
      `https://wa.me/${clinicInfo.whatsapp}?text=${message}`,
      "_blank"
    );
    setSubmitted(true);
  };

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
            <span>Reservasi</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold mb-6"
          >
            Reservasi & Janji Temu
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-teal-100 max-w-2xl mx-auto"
          >
            Buat janji temu dengan mudah tanpa perlu registrasi akun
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

      {/* Steps Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Badge variant="outline" className="mb-4 text-teal-600 border-teal-200">
                <CheckCircle className="w-3 h-3 mr-1" />
                Alur Pendaftaran
              </Badge>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl font-bold mb-4"
            >
              Cara Membuat Janji Temu
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground max-w-2xl mx-auto"
            >
              Proses mudah dalam 3 langkah sederhana
            </motion.p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <Card className="h-full text-center hover:shadow-card transition-all duration-300 group">
                  <CardContent className="p-8">
                    <motion.div
                      className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <step.icon className="w-8 h-8" />
                    </motion.div>
                    <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                    <p className="text-muted-foreground text-sm">{step.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Badge variant="outline" className="mb-4 text-teal-600 border-teal-200">
                <ClipboardList className="w-3 h-3 mr-1" />
                Formulir
              </Badge>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl font-bold mb-4"
            >
              Formulir Janji Temu
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground"
            >
              Isi data berikut dan kami akan menghubungi Anda segera.
            </motion.p>
          </div>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <Card className="border-teal-200 bg-teal-50/50">
                  <CardContent className="p-8 text-center">
                    <motion.div
                      className="w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    >
                      <CheckCircle className="w-10 h-10 text-green-600" />
                    </motion.div>
                    <h3 className="text-2xl font-semibold mb-2">
                      Formulir Berhasil Dikirim!
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Terima kasih, {formData.nama}. Admin kami akan segera
                      menghubungi Anda melalui WhatsApp untuk konfirmasi jadwal
                      kunjungan.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          nama: "",
                          whatsapp: "",
                          poli: "",
                          dokter: "",
                          tanggal: "",
                          keluhan: "",
                        });
                      }}
                      className="border-teal-200 text-teal-600 hover:bg-teal-50"
                    >
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Buat Reservasi Lagi
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Card className="shadow-card">
                  <CardContent className="p-6 lg:p-8">
                    <form onSubmit={handleSubmitWhatsApp} className="space-y-6">
                      {/* Nama */}
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="space-y-2"
                      >
                        <Label htmlFor="nama" className="flex items-center gap-2">
                          <User className="w-4 h-4 text-teal-600" />
                          Nama Lengkap *
                        </Label>
                        <Input
                          type="text"
                          id="nama"
                          name="nama"
                          placeholder="Masukkan nama lengkap Anda"
                          value={formData.nama}
                          onChange={handleChange}
                          required
                          className="h-12"
                        />
                      </motion.div>

                      {/* WhatsApp */}
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15 }}
                        className="space-y-2"
                      >
                        <Label
                          htmlFor="whatsapp"
                          className="flex items-center gap-2"
                        >
                          <Phone className="w-4 h-4 text-teal-600" />
                          Nomor WhatsApp *
                        </Label>
                        <Input
                          type="tel"
                          id="whatsapp"
                          name="whatsapp"
                          placeholder="Contoh: 08123456789"
                          value={formData.whatsapp}
                          onChange={handleChange}
                          required
                          className="h-12"
                        />
                      </motion.div>

                      {/* Poli */}
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="space-y-2"
                      >
                        <Label htmlFor="poli" className="flex items-center gap-2">
                          <Stethoscope className="w-4 h-4 text-teal-600" />
                          Pilihan Poli / Layanan *
                        </Label>
                        <Select
                          value={formData.poli}
                          onValueChange={(value) =>
                            handleSelectChange("poli", value)
                          }
                          required
                        >
                          <SelectTrigger className="h-12">
                            <SelectValue placeholder="-- Pilih Poli --" />
                          </SelectTrigger>
                          <SelectContent>
                            {services.map((s) => (
                              <SelectItem key={s.id} value={s.name}>
                                {s.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </motion.div>

                      {/* Dokter */}
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.25 }}
                        className="space-y-2"
                      >
                        <Label
                          htmlFor="dokter"
                          className="flex items-center gap-2"
                        >
                          <UserCircle className="w-4 h-4 text-teal-600" />
                          Pilihan Dokter (Opsional)
                        </Label>
                        <Select
                          value={formData.dokter}
                          onValueChange={(value) =>
                            handleSelectChange("dokter", value)
                          }
                        >
                          <SelectTrigger className="h-12">
                            <SelectValue placeholder="-- Pilih Dokter (Opsional) --" />
                          </SelectTrigger>
                          <SelectContent>
                            {doctors.map((d) => (
                              <SelectItem key={d.id} value={d.name}>
                                {d.name} - {d.specialty}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </motion.div>

                      {/* Tanggal */}
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="space-y-2"
                      >
                        <Label
                          htmlFor="tanggal"
                          className="flex items-center gap-2"
                        >
                          <Calendar className="w-4 h-4 text-teal-600" />
                          Tanggal Kunjungan *
                        </Label>
                        <Input
                          type="date"
                          id="tanggal"
                          name="tanggal"
                          value={formData.tanggal}
                          onChange={handleChange}
                          required
                          className="h-12"
                        />
                      </motion.div>

                      {/* Keluhan */}
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.35 }}
                        className="space-y-2"
                      >
                        <Label
                          htmlFor="keluhan"
                          className="flex items-center gap-2"
                        >
                          <FileText className="w-4 h-4 text-teal-600" />
                          Keluhan / Catatan
                        </Label>
                        <Textarea
                          id="keluhan"
                          name="keluhan"
                          rows={4}
                          placeholder="Jelaskan keluhan atau catatan tambahan..."
                          value={formData.keluhan}
                          onChange={handleChange}
                          className="resize-none"
                        />
                      </motion.div>

                      <Separator />

                      {/* Submit */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                      >
                        <Button
                          type="submit"
                          size="lg"
                          className="w-full bg-teal-600 hover:bg-teal-700 text-white"
                        >
                          <Send className="w-4 h-4 mr-2" />
                          Kirim via WhatsApp
                        </Button>
                      </motion.div>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Direct WhatsApp */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-8"
          >
            <Card className="border-dashed border-2 border-teal-200 bg-teal-50/30">
              <CardContent className="p-8 text-center">
                <h3 className="text-lg font-semibold mb-2">
                  Atau Hubungi Langsung via WhatsApp
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Jika Anda ingin berkonsultasi terlebih dahulu sebelum membuat
                  janji temu
                </p>
                <Button
                  className="bg-[#25D366] hover:bg-[#128C7E] text-white"
                  size="lg"
                  asChild
                >
                  <Link
                    href={`https://wa.me/${clinicInfo.whatsapp}?text=${encodeURIComponent(
                      "Halo, saya ingin bertanya mengenai layanan di Klinik Sehat Sentosa."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg
                      className="w-5 h-5 mr-2"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Chat WhatsApp Langsung
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </>
  );
}
