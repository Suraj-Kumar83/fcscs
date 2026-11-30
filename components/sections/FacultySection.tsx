
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  GraduationCap,
  BookOpen,
  CalendarDays,
  Award,
  Microscope,
  Landmark,
  Atom,
} from "lucide-react";

const faculty = [
  {
    name: "Dr. Mukesh Sahay",
    image: "/images/faculty/faculty1.jpg",
    department: "Social Science",
    joiningDate: "06 April 2026",
    qualification: "MA (History)",
    achievements: ["UGC NET Qualified", "PhD (Environmental History)"],
    icon: Landmark,
    theme: "from-blue-700 to-indigo-600",
    light: "bg-blue-50",
    iconColor: "text-blue-700",
    accent: "border-blue-200",
  },
  {
    name: "Dr. Veer Singh",
    image: "/images/faculty/faculty2.png",
    department: "Social Science",
    joiningDate: "06 April 2026",
    qualification: "M.A. Geography",
    achievements: ["UGC NET – JRF Qualified", "PhD Geography"],
    icon: BookOpen,
    theme: "from-emerald-600 to-teal-600",
    light: "bg-emerald-50",
    iconColor: "text-emerald-700",
    accent: "border-emerald-200",
  },
  {
    name: "Dr. Shailendra Chamola",
    image: "/images/faculty/faculty3.png",
    department: "Science and Technology",
    joiningDate: "06 April 2026",
    qualification: "M.Sc Physics",
    achievements: ["B.Ed Completed", "Ph.D Physics"],
    icon: Atom,
    theme: "from-violet-600 to-purple-600",
    light: "bg-violet-50",
    iconColor: "text-violet-700",
    accent: "border-violet-200",
  },
];

export default function FacultySection() {
  return (
    <section
      id="faculty"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#f4f7fb] to-[#f8f5ed] pt-5 pb-16 md:pb-20"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-violet-200/25 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-indigo-800">
            <GraduationCap size={16} />
            Academic Team
          </span>

          <h2 className="mt-5 text-3xl font-black tracking-tight text-[#102d46] sm:text-4xl lg:text-5xl">
            Our{" "}
            <span className="bg-gradient-to-r from-blue-700 via-teal-600 to-violet-600 bg-clip-text text-transparent">
              Faculties
            </span>
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
            Meet the academic faculty supporting students through subject
            knowledge, academic guidance, and competitive examination
            preparation.
          </p>
        </motion.div>

        {/* Faculty Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {faculty.map((person, index) => {
            const Icon = person.icon;

            return (
              <motion.article
                key={person.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
                className={`group overflow-hidden rounded-3xl border ${person.accent} bg-white shadow-[0_10px_35px_rgba(15,40,65,0.06)] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl`}
              >
                {/* Faculty Image Header */}
                <div
                  className={`relative overflow-hidden bg-gradient-to-br ${person.theme} px-6 pb-6 pt-7 text-white`}
                >
                  {/* Decorative Shapes */}
                  <div className="absolute -right-8 -top-12 h-40 w-40 rounded-full border-[22px] border-white/10" />

                  <div className="absolute -bottom-16 left-1/3 h-36 w-36 rounded-full bg-white/10 blur-2xl" />

                  <div className="relative flex items-start justify-between gap-4">

                    {/* Faculty Photograph */}
                    <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border-2 border-white/80 bg-white/20 shadow-xl sm:h-32 sm:w-32">
                      <Image
                        src={person.image}
                        alt={person.name}
                        fill
                        sizes="(max-width: 640px) 112px, 128px"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Faculty Badge */}
                    <span className="rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                      Faculty Member
                    </span>
                  </div>

                  {/* Faculty Name */}
                  <div className="relative mt-6">
                    <h3 className="text-2xl font-black leading-tight">
                      {person.name}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-white/85">
                      {person.department}
                    </p>
                  </div>
                </div>

                {/* Faculty Details */}
                <div className="p-6">

                  {/* Date of Joining */}
                  <div className="mb-5 flex items-center gap-3 rounded-xl bg-slate-50 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-slate-600 shadow-sm">
                      <CalendarDays size={19} />
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Date of Joining
                      </p>

                      <p className="mt-1 text-sm font-bold text-[#102d46]">
                        {person.joiningDate}
                      </p>
                    </div>
                  </div>

                  {/* Qualifications */}
                  <div>
                    <div className="mb-3 flex items-center gap-2">
                      <GraduationCap
                        size={19}
                        className={person.iconColor}
                      />

                      <h4 className="font-bold text-[#102d46]">
                        Academic Qualifications
                      </h4>
                    </div>

                    <div className="space-y-3">

                      {/* Main Qualification */}
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${person.light} ${person.iconColor}`}
                        >
                          <BookOpen size={13} />
                        </span>

                        <p className="text-sm leading-6 text-slate-700">
                          {person.qualification}
                        </p>
                      </div>

                      {/* Additional Qualifications */}
                      {person.achievements.map((achievement) => (
                        <div
                          key={achievement}
                          className="flex items-start gap-3"
                        >
                          <span
                            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${person.light} ${person.iconColor}`}
                          >
                            <Award size={13} />
                          </span>

                          <p className="text-sm leading-6 text-slate-700">
                            {achievement}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Gradient Line */}
                  <div
                    className={`mt-6 h-1 w-full rounded-full bg-gradient-to-r ${person.theme} opacity-70 transition-all duration-300 group-hover:opacity-100`}
                  />
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-9 flex flex-col items-center justify-between gap-5 rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm sm:flex-row sm:p-7"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#102d46] to-[#087f78] text-white">
              <Microscope size={24} />
            </div>

            <div>
              <h3 className="font-bold text-[#102d46]">
                Academic Guidance & Expertise
              </h3>

              <p className="mt-1 text-sm text-slate-600">
                Supporting learning across Social Science, Science and
                Technology.
              </p>
            </div>
          </div>

          <span className="rounded-full bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-800">
            FCSCS – HNBGU
          </span>
        </motion.div>

      </div>
    </section>
  );
}
