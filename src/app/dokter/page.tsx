"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { doctors } from "@/data/clinic-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  UserCircle,
  Calendar,
  Stethoscope,
  GraduationCap,
  Clock,
  RotateCcw,
  SearchX,
} from "lucide-react";

const specialties = ["Semua", ...Array.from(new Set(doctors.map((d) => d.specialty)))];
const days = ["Semua", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

export default function DokterPage() {
  const [filterSpecialty, setFilterSpecialty] = useState("Semua");
  const [filterDay, setFilterDay] = useState("Semua");

  const filteredDoctors = doctors.filter((doc) => {
    const matchSpecialty =
      filterSpecialty === "Semua" || doc.specialty === filterSpecialty;
    const matchDay =
      filterDay === "Semua" || doc.schedule.some((s) => s.day === filterDay);
    return matchSpecialty && matchDay;
  });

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
            <span>Dokter</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold mb-6"
          >
            Direktori & Jadwal Dokter
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-teal-100 max-w-2xl mx-auto"
          >
            Temukan dokter spesialis yang tepat dan sesuaikan jadwal kunjungan Anda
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

      {/* Filters Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Badge variant="outline" className="mb-4 text-teal-600 border-teal-200">
                <SearchX className="w-3 h-3 mr-1" />
                Filter Pencarian
              </Badge>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl font-bold mb-4"
            >
              Cari Dokter
            </motion.h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="w-20 h-1 bg-gradient-to-r from-teal-500 to-teal-600 mx-auto rounded-full"
            />
          </div>

          {/* Specialty Filter */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
              <Stethoscope className="w-4 h-4" />
              Berdasarkan Spesialisasi:
            </h3>
            <Tabs value={filterSpecialty} onValueChange={setFilterSpecialty} className="w-full">
              <TabsList className="flex flex-wrap h-auto gap-2 bg-transparent justify-start">
                {specialties.map((s) => (
                  <TabsTrigger
                    key={s}
                    value={s}
                    className="data-[state=active]:bg-teal-600 data-[state=active]:text-white px-4 py-2 rounded-full border border-slate-200"
                  >
                    {s}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </motion.div>

          {/* Day Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h3 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Berdasarkan Hari Praktik:
            </h3>
            <Tabs value={filterDay} onValueChange={setFilterDay} className="w-full">
              <TabsList className="flex flex-wrap h-auto gap-2 bg-transparent justify-start">
                {days.map((d) => (
                  <TabsTrigger
                    key={d}
                    value={d}
                    className="data-[state=active]:bg-teal-600 data-[state=active]:text-white px-4 py-2 rounded-full border border-slate-200"
                  >
                    {d}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </motion.div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {filteredDoctors.length === 0 ? (
              <motion.div
                key="no-results"
                className="text-center py-16"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="w-24 h-24 mx-auto mb-6 bg-slate-100 rounded-full flex items-center justify-center"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <SearchX className="w-12 h-12 text-slate-400" />
                </motion.div>
                <h3 className="text-xl font-semibold mb-2">
                  Tidak ada dokter yang sesuai
                </h3>
                <p className="text-muted-foreground mb-6">
                  Tidak ada dokter yang sesuai dengan filter yang dipilih.
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setFilterSpecialty("Semua");
                    setFilterDay("Semua");
                  }}
                  className="border-teal-200 text-teal-600 hover:bg-teal-50"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset Filter
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="results"
                className="grid gap-6"
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.1,
                    },
                  },
                }}
              >
                {filteredDoctors.map((doctor, index) => (
                  <motion.div
                    key={doctor.id}
                    variants={{
                      hidden: { opacity: 0, y: 30 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: {
                          duration: 0.5,
                          ease: [0.25, 0.1, 0.25, 1],
                        },
                      },
                    }}
                    layout
                  >
                    <Card className="overflow-hidden hover:shadow-card transition-all duration-300">
                      <CardContent className="p-6 lg:p-8">
                        <div className="grid lg:grid-cols-[200px_1fr] gap-6 lg:gap-8">
                          {/* Doctor Avatar */}
                          <div className="flex lg:flex-col items-center lg:items-start gap-4">
                            <motion.div
                              className="w-20 h-20 lg:w-full lg:h-40 bg-gradient-to-br from-teal-50 to-slate-100 rounded-2xl flex items-center justify-center text-4xl lg:text-6xl flex-shrink-0"
                              whileHover={{ scale: 1.05, rotate: 5 }}
                            >
                              👨‍⚕️
                            </motion.div>
                            <div className="lg:hidden">
                              <h3 className="text-lg font-semibold">{doctor.name}</h3>
                              <Badge className="bg-teal-50 text-teal-700 hover:bg-teal-100 border-0">
                                {doctor.specialty}
                              </Badge>
                            </div>
                          </div>

                          {/* Doctor Info */}
                          <div className="flex-1">
                            <div className="hidden lg:block mb-4">
                              <h3 className="text-xl font-semibold mb-1">{doctor.name}</h3>
                              <div className="flex items-center gap-3 flex-wrap">
                                <Badge className="bg-teal-50 text-teal-700 hover:bg-teal-100 border-0">
                                  <Stethoscope className="w-3 h-3 mr-1" />
                                  {doctor.specialty}
                                </Badge>
                                <span className="text-sm text-muted-foreground flex items-center gap-1">
                                  <GraduationCap className="w-4 h-4" />
                                  {doctor.education}
                                </span>
                              </div>
                            </div>

                            <p className="text-muted-foreground mb-4 leading-relaxed">
                              {doctor.bio}
                            </p>

                            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                              <UserCircle className="w-4 h-4" />
                              <span>{doctor.experience}</span>
                            </div>

                            {/* Schedule Table */}
                            <div className="mb-4">
                              <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                                <Clock className="w-4 h-4 text-teal-600" />
                                Jadwal Praktik:
                              </h4>
                              <div className="overflow-x-auto">
                                <Table>
                                  <TableHeader>
                                    <TableRow>
                                      <TableHead>Hari</TableHead>
                                      <TableHead>Jam Praktik</TableHead>
                                    </TableRow>
                                  </TableHeader>
                                  <TableBody>
                                    {doctor.schedule.map((s, i) => (
                                      <TableRow key={i}>
                                        <TableCell className="font-medium">{s.day}</TableCell>
                                        <TableCell>{s.hours}</TableCell>
                                      </TableRow>
                                    ))}
                                  </TableBody>
                                </Table>
                              </div>
                            </div>

                            <motion.div
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                            >
                              <Button className="bg-teal-600 hover:bg-teal-700 text-white" asChild>
                                <Link href="/reservasi">
                                  <Calendar className="w-4 h-4 mr-2" />
                                  Buat Janji dengan {doctor.name.split(",")[0]}
                                </Link>
                              </Button>
                            </motion.div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
