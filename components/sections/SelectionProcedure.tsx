
"use client";

import { motion } from "framer-motion";
import {
  ClipboardCheck,
  FileText,
  Clock,
  Award,
  BookOpen,
  Globe,
  Landmark,
  Map,
  Scale,
  TrendingUp,
  Leaf,
  Microscope,
  Brain,
  Languages,
  CheckCircle2,
  GraduationCap,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

const examStats = [
  {
    icon: FileText,
    value: "100",
    label: "Total Questions",
    detail: "Multiple Choice Questions",
    gradient: "from-blue-600 to-cyan-500",
    background: "from-blue-50 to-cyan-50",
  },
  {
    icon: Award,
    value: "100",
    label: "Total Marks",
    detail: "1 Mark Per Question",
    gradient: "from-amber-500 to-orange-500",
    background: "from-amber-50 to-orange-50",
  },
  {
    icon: Clock,
    value: "2 Hours",
    label: "Exam Duration",
    detail: "120 Minutes",
    gradient: "from-emerald-600 to-teal-500",
    background: "from-emerald-50 to-teal-50",
  },
];

const subjects = [
  {
    number: "01",
    icon: Globe,
    title: "Current Affairs",
    description: "National and International Importance",
    color: "text-blue-700",
    bg: "bg-blue-100",
  },
  {
    number: "02",
    icon: Landmark,
    title: "History",
    description: "History of India and Uttarakhand",
    color: "text-amber-700",
    bg: "bg-amber-100",
  },
  {
    number: "03",
    icon: Map,
    title: "Geography",
    description: "Indian and World Geography",
    color: "text-emerald-700",
    bg: "bg-emerald-100",
  },
  {
    number: "04",
    icon: Scale,
    title: "Indian Polity",
    description: "Indian Polity and Governance",
    color: "text-violet-700",
    bg: "bg-violet-100",
  },
  {
    number: "05",
    icon: TrendingUp,
    title: "Economy",
    description: "Economic and Social Development",
    color: "text-orange-700",
    bg: "bg-orange-100",
  },
  {
    number: "06",
    icon: Leaf,
    title: "Environment",
    description: "Ecology, Biodiversity and Climate Change",
    color: "text-green-700",
    bg: "bg-green-100",
  },
  {
    number: "07",
    icon: Microscope,
    title: "Science & Technology",
    description: "General Science and Technology",
    color: "text-cyan-700",
    bg: "bg-cyan-100",
  },
  {
    number: "08",
    icon: Brain,
    title: "Logical Reasoning",
    description: "Logical Reasoning and Mental Ability",
    color: "text-purple-700",
    bg: "bg-purple-100",
  },
  {
    number: "09",
    icon: Languages,
    title: "General English",
    description: "English Language and Understanding",
    color: "text-rose-700",
    bg: "bg-rose-100",
  },
  {
    number: "10",
    icon: BookOpen,
    title: "General Hindi",
    description: "Hindi Language and Understanding",
    color: "text-indigo-700",
    bg: "bg-indigo-100",
  },
];

const steps = [
  {
    number: "01",
    title: "Common Entrance Test",
    description:
      "Candidates appear for the University-organized Common Entrance Test (CET).",
  },
  {
    number: "02",
    title: "Performance Assessment",
    description:
      "Candidates are assessed through their performance in the entrance examination.",
  },
  {
    number: "03",
    title: "Merit Preparation",
    description:
      "A merit list is prepared based on the marks obtained in the CET.",
  },
  {
    number: "04",
    title: "Final Selection",
    description:
      "Admission is granted based on CET merit and fulfillment of prescribed eligibility conditions.",
  },
];

export default function SelectionProcedure() {
  return (
    <section
      id="selection-procedure"
      className="relative overflow-hidden bg-gradient-to-br from-[#F7FAFD] via-white to-[#F8F3E9] pt-5 pb-16 md:pb-20"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-blue-200/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-20 h-96 w-96 rounded-full bg-amber-200/20 blur-3xl" />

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
              Admission Guidelines
            </span>
          </div>

          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-[#102D46] sm:text-4xl md:text-5xl">
                Selection Procedure
                <span className="block bg-gradient-to-r from-[#B18B43] via-[#C49B50] to-[#087F78] bg-clip-text text-transparent">
                  for Admission
                </span>
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#71808E] md:text-base">
                Admission to FCSCS at H.N.B. Garhwal University is
                carried out through a University-organized Common
                Entrance Test (CET)/Merit based selection process.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start rounded-full border border-blue-100 bg-blue-50 px-4 py-2 lg:self-auto">
              <ClipboardCheck size={16} className="text-blue-700" />
              <span className="text-xs font-semibold text-blue-700">
                CET Based Selection
              </span>
            </div>
          </div>
        </motion.div>

        {/* Admission Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-[#102D46] via-[#174666] to-[#087F78] p-7 shadow-xl shadow-blue-950/10 sm:p-9 lg:p-10"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_0.8fr]">

            <div>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-[#E8C987]">
                <GraduationCap size={25} />
              </div>

              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#E8C987]">
                Entrance Examination
              </span>

              <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                Common Entrance Test
              </h3>

              <p className="mt-4 max-w-xl text-sm leading-7 text-white/70">
                The entrance examination is designed to assess the
                aptitude, general awareness, analytical ability,
                and academic preparedness of candidates aspiring
                for Civil Services and other competitive examinations.
              </p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-md sm:p-7">
              <div className="mb-5 flex items-center gap-3">
                <BookOpen size={20} className="text-[#E8C987]" />
                <h4 className="text-sm font-bold text-white">
                  Examination Pattern
                </h4>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <span className="text-sm text-white/65">
                    Based On
                  </span>
                  <span className="text-sm font-semibold text-white">
                    UPSC Prelims
                  </span>
                </div>

                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <span className="text-sm text-white/65">
                    Components
                  </span>
                  <span className="text-sm font-semibold text-[#E8C987]">
                    GS + CSAT
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/65">
                    Question Type
                  </span>
                  <span className="text-sm font-semibold text-white">
                    Objective (MCQs)
                  </span>
                </div>
              </div>
            </div>

          </div>
        </motion.div>

        {/* Examination Statistics */}
        <div className="mb-14 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {examStats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className={`group relative overflow-hidden rounded-2xl border border-white bg-gradient-to-br ${stat.background} p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full border border-white/70 transition-transform duration-500 group-hover:scale-125" />

                <div className="relative flex items-center justify-between">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${stat.gradient} text-white shadow-lg`}>
                    <Icon size={23} />
                  </div>

                  <span className="text-3xl font-bold tracking-tight text-[#102D46]">
                    {stat.value}
                  </span>
                </div>

                <h4 className="relative mt-6 text-base font-bold text-[#102D46]">
                  {stat.label}
                </h4>

                <p className="relative mt-1 text-xs text-[#82909C]">
                  {stat.detail}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Syllabus Section */}
        <div className="mb-14">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div>
              <div className="mb-3 flex items-center gap-2">
                <BookOpen size={17} className="text-[#B18B43]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A17D3D]">
                  CET Syllabus
                </span>
              </div>

              <h3 className="text-2xl font-bold text-[#102D46] sm:text-3xl">
                Subjects & Topics Covered
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-7 text-[#71808E]">
                The entrance examination covers the following
                subject areas, with special reference to Uttarakhand.
              </p>
            </div>

            <span className="rounded-full border border-[#D8B46A]/30 bg-[#D8B46A]/10 px-4 py-2 text-xs font-semibold text-[#947033]">
              10 Subject Areas
            </span>
          </motion.div>

          {/* Subject Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject, index) => {
              const Icon = subject.icon;

              return (
                <motion.div
                  key={subject.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: (index % 3) * 0.1 }}
                  className="group flex items-center gap-4 rounded-2xl border border-[#E9EDF0] bg-white/90 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-lg"
                >
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${subject.bg} ${subject.color} transition-transform duration-300 group-hover:scale-110`}>
                    <Icon size={22} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex items-center gap-2">
                      <span className="text-[9px] font-bold tracking-wider text-[#B18B43]">
                        {subject.number}
                      </span>

                      <h4 className="text-sm font-bold text-[#102D46]">
                        {subject.title}
                      </h4>
                    </div>

                    <p className="text-xs leading-5 text-[#82909C]">
                      {subject.description}
                    </p>
                  </div>

                  <ArrowRight
                    size={16}
                    className="shrink-0 text-[#B7C0C8] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#087F78]"
                  />
                </motion.div>
              );
            })}
          </div>

          {/* Uttarakhand Special Note */}
          <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-amber-100 bg-gradient-to-r from-[#FFF7E8] via-[#FFFDF8] to-[#EDF7F5] p-5 sm:flex-row sm:items-center sm:p-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-md">
              <Map size={21} />
            </div>

            <div>
              <h4 className="text-sm font-bold text-[#102D46]">
                Special Focus on Uttarakhand
              </h4>

              <p className="mt-1 text-xs leading-6 text-[#71808E]">
                Candidates are expected to have general awareness
                about the above topics with special reference
                to Uttarakhand.
              </p>
            </div>
          </div>
        </div>

        {/* Selection Process */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="mb-8">
            <div className="mb-3 flex items-center gap-2">
              <ShieldCheck size={17} className="text-[#087F78]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#087F78]">
                Admission Process
              </span>
            </div>

            <h3 className="text-2xl font-bold text-[#102D46] sm:text-3xl">
              How Selection Works
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#71808E]">
              Selection is based on CET performance and the prescribed
              eligibility conditions under the scheme.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="relative rounded-2xl border border-[#E9EDF0] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-3xl font-bold tracking-tight text-[#D8B46A]/60">
                  {step.number}
                </span>

                <div className="my-5 h-1 w-10 rounded-full bg-gradient-to-r from-[#B18B43] to-[#087F78]" />

                <h4 className="text-base font-bold text-[#102D46]">
                  {step.title}
                </h4>

                <p className="mt-3 text-xs leading-6 text-[#82909C]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Final Selection Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#102D46] via-[#174666] to-[#087F78] p-7 shadow-xl shadow-blue-950/10 sm:p-9"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[#E8C987]">
              <CheckCircle2 size={28} />
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E8C987]">
                Final Selection Criteria
              </span>

              <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                Merit-Based Admission
              </h3>

              <p className="mt-3 max-w-4xl text-sm leading-7 text-white/70">
                Selection of candidates will be made strictly on the
                basis of merit obtained in the Common Entrance Test
                and fulfillment of eligibility conditions prescribed
                under the scheme.
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
