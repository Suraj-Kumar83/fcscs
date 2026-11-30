
"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  Users,
  BookOpen,
  Target,
  Award,
  ArrowUpRight,
  CalendarDays,
  Landmark,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

const objectives = [
  {
    number: "01",
    icon: BookOpen,
    title: "Academic Excellence",
    description:
      "Access to quality study materials, expert mentorship and a supportive learning environment.",
    color: "from-blue-500/15 to-cyan-400/10",
    iconColor: "text-blue-700",
    accent: "bg-blue-600",
  },
  {
    number: "02",
    icon: Target,
    title: "Competitive Preparation",
    description:
      "Structured preparation for UPSC, State PSC and other government service examinations.",
    color: "from-emerald-500/15 to-teal-400/10",
    iconColor: "text-emerald-700",
    accent: "bg-emerald-600",
  },
  {
    number: "03",
    icon: Award,
    title: "Overall Development",
    description:
      "Personality development, competitive skills and career guidance to build future leaders.",
    color: "from-amber-500/20 to-orange-300/10",
    iconColor: "text-amber-700",
    accent: "bg-amber-600",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-to-br from-[#F8FAFD] via-white to-[#F7F2E9] py-20 md:py-28 lg:py-32"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-blue-200/30 via-cyan-100/20 to-transparent blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-gradient-to-tr from-amber-200/30 via-orange-100/20 to-transparent blur-3xl" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-gradient-to-r from-[#B18B43] to-[#087F78]" />

            <span className="bg-gradient-to-r from-[#A17D3D] to-[#087F78] bg-clip-text text-[11px] font-bold uppercase tracking-[0.25em] text-transparent">
              About The Initiative
            </span>
          </div>

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <h2 className="max-w-3xl text-[38px] font-bold leading-[1.12] tracking-[-0.04em] text-[#102D46] sm:text-5xl md:text-6xl lg:text-[68px]">
              Creating Opportunities.
              <br />

              <span className="bg-gradient-to-r from-[#B18B43] via-[#C79D50] to-[#087F78] bg-clip-text text-transparent">
                Shaping Futures.
              </span>
            </h2>

            <p className="max-w-sm border-l-2 border-gradient-to-b border-[#D8B46A] pl-5 text-sm leading-7 text-[#6D7882] md:text-base">
              A dedicated initiative to make quality civil services
              coaching accessible and empower aspiring students
              through education.
            </p>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-7 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-cyan-100 text-[#245477]">
                <Landmark size={20} />
              </div>

              <h3 className="text-sm font-bold uppercase tracking-wider text-[#102D46]">
                About FCSCS
              </h3>
            </div>

            <div className="space-y-6 text-[15px] leading-[2] text-[#606D78] md:text-base">
              <p>
                The Free Coaching Scheme for Civil Services (FCSCS)
                at H.N.B. Garhwal University was started in
                <span className="font-semibold text-[#102D46]">
                  {" "}January 2026
                </span>
                {" "}with the support and funding of the Government
                of Uttarakhand. The scheme has been introduced to
                provide free and quality coaching facilities to
                Scheduled Caste (SC) students preparing for Civil
                Services and other competitive examinations.
              </p>

              <p>
                FCSCS aims to empower SC students by creating better
                opportunities for academic learning, personality
                development, competitive skill enhancement, and
                career guidance. The scheme focuses on providing
                expert mentorship, study materials, mock tests, and
                a supportive academic environment to help students
                compete successfully in UPSC, State PSC, and other
                government service examinations.
              </p>

              <p>
                A total of 50 seats have been allocated under the
                Free Coaching Scheme for Civil Services (FCSCS) for
                SC category students at H.N.B. Garhwal University.
                Through this initiative, the university is committed
                to promoting educational empowerment, social equality,
                and greater representation of SC students in public
                administration and governance.
              </p>
            </div>

            
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-5"
          >
            {/* Main Seats Card */}
            <div className="group relative flex min-h-[370px] flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-[#102D46] via-[#174666] to-[#087F78] p-8 text-white shadow-2xl shadow-blue-950/10 sm:p-10">

              {/* Glow Effects */}
              <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-cyan-300/15 blur-3xl transition-transform duration-700 group-hover:scale-125" />

              <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-amber-300/10 blur-3xl" />

              <div className="absolute right-0 top-0 h-64 w-64 rounded-full border border-white/10" />

              <div className="absolute right-7 top-7 h-44 w-44 rounded-full border border-[#D8B46A]/20" />

              <div className="relative flex items-center justify-between">
                <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#F1D99E] backdrop-blur-md">
                  FCSCS At A Glance
                </span>

                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#E8C987]">
                  <GraduationCap size={24} />
                </div>
              </div>

              <div className="relative mt-10">
                <p className="mb-1 text-xs font-medium uppercase tracking-[0.2em] text-white/65">
                  Dedicated Opportunities
                </p>

                <div className="flex items-baseline gap-3">
                  <span className="bg-gradient-to-b from-white via-[#E8D8B2] to-[#D8B46A] bg-clip-text text-[120px] font-bold leading-none tracking-[-0.09em] text-transparent sm:text-[145px]">
                    50
                  </span>

                  <span className="text-xl font-semibold text-[#E8C987]">
                    Seats
                  </span>
                </div>

                <p className="mt-4 max-w-[280px] text-sm leading-7 text-white/70">
                  Dedicated coaching opportunities for Scheduled
                  Caste (SC) category students.
                </p>
              </div>

              <div className="relative mt-8 flex items-center justify-between border-t border-white/20 pt-5">
                <span className="text-xs text-white/65">
                  Scheme Launched
                </span>

                <span className="flex items-center gap-2 text-sm font-semibold text-[#F1D99E]">
                  <CalendarDays size={16} />
                  January 2026
                </span>
              </div>
            </div>

            {/* Information Cards */}
            <div className="grid grid-cols-2 gap-4">

              <div className="group rounded-2xl border border-blue-100 bg-gradient-to-br from-white via-[#F1F7FD] to-[#E3EFFB] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-900/5 sm:p-6">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/20">
                  <CalendarDays size={21} />
                </div>

                <p className="text-base font-bold text-[#102D46]">
                  Government
                </p>

                <p className="mt-2 text-xs leading-6 text-[#71808E]">
                  Supported and funded by the Government of Uttarakhand.
                </p>
              </div>

              <div className="group rounded-2xl border border-emerald-100 bg-gradient-to-br from-white via-[#EFFAF7] to-[#DDF5ED] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-900/5 sm:p-6">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-500 text-white shadow-lg shadow-emerald-500/20">
                  <Users size={21} />
                </div>

                <p className="text-base font-bold text-[#102D46]">
                  SC Students
                </p>

                <p className="mt-2 text-xs leading-6 text-[#71808E]">
                  Focused on educational access and empowerment.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Objectives Section */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-24 border-t border-[#E5E9ED] pt-14 md:mt-32"
        >
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Sparkles size={16} className="text-[#B18B43]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A17D3D]">
                  Our Commitment
                </span>
              </div>

              <h3 className="text-3xl font-bold tracking-tight text-[#102D46] md:text-4xl">
                What We Aim To Achieve
              </h3>
            </div>

            <p className="max-w-xs text-sm leading-6 text-[#7B8791]">
              Building a stronger foundation for learning,
              preparation and professional growth.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {objectives.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className={`group relative overflow-hidden rounded-2xl border border-white bg-gradient-to-br ${item.color} p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-slate-900/5 sm:p-8`}
                >
                  <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/60 transition-transform duration-500 group-hover:scale-125" />

                  <div className="relative flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest text-[#87929B]">
                      {item.number}
                    </span>

                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm ${item.iconColor}`}>
                      <Icon size={23} />
                    </div>
                  </div>

                  <div className={`relative mt-12 h-1 w-10 rounded-full ${item.accent}`} />

                  <h4 className="relative mt-5 text-xl font-bold text-[#102D46]">
                    {item.title}
                  </h4>

                  <p className="relative mt-3 max-w-xs text-sm leading-7 text-[#75818B]">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
