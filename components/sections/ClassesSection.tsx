
"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  BookOpen,
  CalendarDays,
  Users,
  Clock,
  ArrowUpRight,
  Landmark,
  CheckCircle2,
} from "lucide-react";

const courseInfo = [
  {
    icon: Clock,
    label: "Course Duration",
    value: "One Year",
    description: "Structured coaching programme",
    gradient: "from-blue-600 to-cyan-500",
    background: "from-blue-50 to-cyan-50",
  },
  {
    icon: Users,
    label: "Total Seats",
    value: "50 Seats",
    description: "For eligible SC category students",
    gradient: "from-emerald-600 to-teal-500",
    background: "from-emerald-50 to-teal-50",
  },
  {
    icon: GraduationCap,
    label: "Eligibility",
    value: "Graduation",
    description: "Any discipline from a recognized University/Institution",
    gradient: "from-violet-600 to-indigo-500",
    background: "from-violet-50 to-indigo-50",
  },
  {
    icon: CalendarDays,
    label: "Admission Opens",
    value: "July / August",
    description: "Generally during these months",
    gradient: "from-amber-600 to-orange-500",
    background: "from-amber-50 to-orange-50",
  },
];

export default function ClassesSection() {
  return (
    <section
      id="classes"
      className="relative overflow-hidden bg-gradient-to-br from-[#F8FAFD] via-white to-[#F8F3E9] pt-5 pb-16 md:pb-20"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-blue-200/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-amber-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[2px] w-9 bg-gradient-to-r from-[#B18B43] to-[#087F78]" />

            <span className="bg-gradient-to-r from-[#A17D3D] to-[#087F78] bg-clip-text text-[11px] font-bold uppercase tracking-[0.24em] text-transparent">
              Academic Programme
            </span>
          </div>

          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-[#102D46] sm:text-4xl md:text-5xl">
                FCSCS Classes
                <span className="block bg-gradient-to-r from-[#B18B43] via-[#C49B50] to-[#087F78] bg-clip-text text-transparent">
                  Prepare. Progress. Succeed.
                </span>
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#71808E] md:text-base">
                Dedicated coaching programmes to help aspiring candidates
                prepare for Civil Services and State Public Service
                Commission examinations.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2 lg:self-auto">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-xs font-semibold text-emerald-700">
                Free Coaching Scheme
              </span>
            </div>
          </div>
        </motion.div>

        {/* Featured Course Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mb-7 overflow-hidden rounded-3xl bg-gradient-to-br from-[#102D46] via-[#174666] to-[#087F78] p-7 shadow-xl shadow-blue-950/10 sm:p-10 lg:p-12"
        >
          {/* Decorative Elements */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full border border-[#D8B46A]/20" />
          <div className="pointer-events-none absolute bottom-0 left-1/3 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl" />

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_auto]">

            {/* Course Details */}
            <div>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-[#E8C987]">
                  <Landmark size={22} />
                </div>

                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E8C987]">
                  Courses Offered
                </span>
              </div>

              <h3 className="max-w-3xl text-2xl font-bold leading-snug text-white sm:text-3xl md:text-4xl">
                Civil Services Examination Preparation
              </h3>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65">
                The coaching programme at FCSCS-HNBGU prepares students
                for the following competitive examinations.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

                {/* UPSC */}
                <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md transition-all duration-300 hover:bg-white/15">
                  <div className="mb-4 flex items-center justify-between">
                    <BookOpen size={22} className="text-[#E8C987]" />
                    <span className="text-[10px] font-bold tracking-widest text-white/40">
                      01
                    </span>
                  </div>

                  <h4 className="text-xl font-bold text-white">
                    UPSC - CSE
                  </h4>

                  <p className="mt-2 text-xs leading-6 text-white/65">
                    Union Public Service Commission
                    Civil Services Examination
                  </p>
                </div>

                {/* UKPSC */}
                <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md transition-all duration-300 hover:bg-white/15">
                  <div className="mb-4 flex items-center justify-between">
                    <GraduationCap size={23} className="text-[#E8C987]" />
                    <span className="text-[10px] font-bold tracking-widest text-white/40">
                      02
                    </span>
                  </div>

                  <h4 className="text-xl font-bold text-white">
                    UKPSC - PCS
                  </h4>

                  <p className="mt-2 text-xs leading-6 text-white/65">
                    Uttarakhand Public Service Commission
                    Examination
                  </p>
                </div>
              </div>
            </div>

            {/* Seat Highlight */}
            <div className="relative mx-auto flex h-48 w-48 flex-col items-center justify-center rounded-full border border-[#D8B46A]/40 bg-gradient-to-br from-white/15 to-white/5 text-center shadow-[0_0_60px_rgba(216,180,106,0.12)] backdrop-blur-md lg:mx-0 lg:h-56 lg:w-56">
              <div className="absolute inset-3 rounded-full border border-white/10" />

              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8C987]">
                Total Seats
              </span>

              <span className="mt-1 text-7xl font-bold leading-none tracking-tight text-white">
                50
              </span>

              <span className="mt-2 text-xs font-medium text-white/65">
                Available Seats
              </span>
            </div>
          </div>
        </motion.div>

        {/* Information Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {courseInfo.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className={`group relative overflow-hidden rounded-2xl border border-white bg-gradient-to-br ${item.background} p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl`}
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full border border-white/70 transition-transform duration-500 group-hover:scale-125" />

                <div className="relative">
                  <div className={`mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} text-white shadow-lg`}>
                    <Icon size={23} />
                  </div>

                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8995A0]">
                    {item.label}
                  </p>

                  <h4 className="mt-2 text-xl font-bold text-[#102D46]">
                    {item.value}
                  </h4>

                  <p className="mt-3 min-h-[44px] text-xs leading-6 text-[#71808E]">
                    {item.description}
                  </p>

                  <div className={`mt-5 h-1 w-10 rounded-full bg-gradient-to-r ${item.gradient} transition-all duration-300 group-hover:w-20`} />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Eligibility Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-7 flex flex-col gap-4 rounded-2xl border border-emerald-100 bg-gradient-to-r from-[#EAF8F1] via-white to-[#EDF5FC] p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-500 text-white shadow-lg shadow-emerald-600/15">
            <CheckCircle2 size={24} />
          </div>

          <div>
            <h4 className="text-base font-bold text-[#102D46]">
              Eligibility Qualification
            </h4>

            <p className="mt-2 text-sm leading-7 text-[#687785]">
              Graduate in any discipline from a recognized
              University/Institution.
            </p>
          </div>

          <div className="sm:ml-auto sm:shrink-0">
            <span className="inline-flex rounded-full bg-emerald-100 px-4 py-2 text-xs font-semibold text-emerald-700">
              Graduate Candidates
            </span>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-col items-center justify-between gap-5 border-t border-[#E5E9ED] pt-8 sm:flex-row">
          <div>
            <h4 className="text-lg font-bold text-[#102D46]">
              Start Your Civil Services Journey
            </h4>

            <p className="mt-1 text-sm text-[#82909C]">
              Explore the admission process and programme details.
            </p>
          </div>

         
        </div>

      </div>
    </section>
  );
}
