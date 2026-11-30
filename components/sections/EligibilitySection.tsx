
"use client";

import { motion } from "framer-motion";
import {
  Users,
  Wallet,
  Fingerprint,
  FileCheck,
  GraduationCap,
  Award,
  ShieldCheck,
  CheckCircle2,
  Landmark,
} from "lucide-react";

const eligibilityCriteria = [
  {
    number: "01",
    title: "SC Category Only",
    description:
      "Only candidates belonging to the Scheduled Caste (SC) category shall be eligible to apply under the scheme.",
    icon: Users,
    color: "from-blue-600 to-indigo-600",
    light: "bg-blue-50",
    iconColor: "text-blue-700",
  },
  {
    number: "02",
    title: "Family Income Limit",
    description:
      "The annual family income of the applicant from all sources should not exceed ₹2.00 lakh per annum.",
    icon: Wallet,
    color: "from-emerald-600 to-teal-600",
    light: "bg-emerald-50",
    iconColor: "text-emerald-700",
  },
  {
    number: "03",
    title: "Aadhaar & Bank Account",
    description:
      "Applicants must possess a valid Aadhaar number and an Aadhaar-linked bank account. Candidates who have applied for Aadhaar may submit their Enrolment ID (EID) at the time of application. Benefits shall be provided only after submission of the Aadhaar number and Aadhaar-seeded bank account details.",
    icon: Fingerprint,
    color: "from-violet-600 to-purple-600",
    light: "bg-violet-50",
    iconColor: "text-violet-700",
  },
  {
    number: "04",
    title: "Valid Income Certificate",
    description:
      "Candidates must submit a valid income certificate issued by a competent authority.",
    icon: FileCheck,
    color: "from-amber-500 to-orange-600",
    light: "bg-amber-50",
    iconColor: "text-amber-700",
  },
  {
    number: "05",
    title: "Final-Year Students",
    description:
      "Candidates appearing in the final year or final semester of graduation may also apply.",
    icon: GraduationCap,
    color: "from-cyan-600 to-blue-600",
    light: "bg-cyan-50",
    iconColor: "text-cyan-700",
  },
  {
    number: "06",
    title: "Merit-Based Admission",
    description:
      "Admission to the FCSCS programme (UPSC/UKPSC Civil Services Coaching) shall be granted strictly on the basis of merit secured in the Common Entrance Test (CET) conducted by H.N.B. Garhwal University.",
    icon: Award,
    color: "from-rose-600 to-pink-600",
    light: "bg-rose-50",
    iconColor: "text-rose-700",
  },
];

export default function EligibilitySection() {
  return (
    <section
      id="eligibility"
      className="relative overflow-hidden bg-gradient-to-b from-[#f5f8fc] via-white to-[#f8f5ed] pt-5 pb-16 md:pb-20"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-28 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-amber-200/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-800">
            <ShieldCheck size={15} />
            Admission Requirements
          </span>

          <h2 className="mt-5 text-3xl font-black tracking-tight text-[#102d46] sm:text-4xl lg:text-5xl">
            Eligibility Criteria{" "}
            <span className="bg-gradient-to-r from-blue-700 via-teal-600 to-emerald-600 bg-clip-text text-transparent">
              for Selection
            </span>
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
            Check the following eligibility conditions before applying for
            admission under the Free Coaching Scheme for Civil Services
            (FCSCS) at H.N.B. Garhwal University.
          </p>
        </motion.div>

        {/* Main eligibility highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-[#102d46] via-[#174666] to-[#087f78] p-7 text-white shadow-xl sm:p-9"
        >
          <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
          <div className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-teal-300/10 blur-3xl" />

          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-emerald-200">
                <Landmark size={18} />
                Important Eligibility Requirement
              </div>

              <h3 className="text-2xl font-bold sm:text-3xl">
                Designed for SC Category Students
              </h3>

              <p className="mt-3 text-sm leading-7 text-blue-50/90 sm:text-base">
                The scheme provides free coaching support to eligible
                Scheduled Caste students preparing for UPSC and UKPSC Civil
                Services examinations.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-5 py-4 backdrop-blur-sm">
              <div className="rounded-xl bg-white/15 p-3">
                <Wallet size={27} className="text-amber-200" />
              </div>
              <div>
                <p className="text-xs font-medium text-blue-100">
                  Maximum Annual Family Income
                </p>
                <p className="text-2xl font-black">₹2.00 Lakh</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Eligibility cards */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {eligibilityCriteria.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_30px_rgba(15,40,65,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.color}`}
                />

                <div className="mb-5 flex items-center justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.light} ${item.iconColor}`}
                  >
                    <Icon size={23} strokeWidth={1.8} />
                  </div>

                  <span className="text-3xl font-black text-slate-100 transition-colors group-hover:text-slate-200">
                    {item.number}
                  </span>
                </div>

                <h3 className="mb-3 text-xl font-bold text-[#102d46]">
                  {item.title}
                </h3>

                <p className="text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Income certificate clarification */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 overflow-hidden rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 via-orange-50 to-yellow-50 p-6 sm:p-8"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-lg">
              <FileCheck size={24} />
            </div>

            <div className="flex-1">
              <h3 className="text-xl font-bold text-[#713f12]">
                Income Certificate – Additional Requirements
              </h3>

              <p className="mt-2 text-sm leading-7 text-amber-950/80">
                The required income certificate must be issued by the
                appropriate authority, depending on the employment status of
                the applicant&apos;s parents or guardians.
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-amber-200/80 bg-white/80 p-5">
                  <p className="font-bold text-[#713f12]">
                    Self-employed Parents / Guardians
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    The income certificate must be issued by a Revenue Officer
                    not below the rank of Tehsildar.
                  </p>
                </div>

                <div className="rounded-xl border border-amber-200/80 bg-white/80 p-5">
                  <p className="font-bold text-[#713f12]">
                    Employed Parents / Guardians
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Submit an income certificate from the employer along with
                    a consolidated income certificate issued by the competent
                    Revenue Authority.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom merit note */}
        <div className="mt-8 flex flex-col items-start gap-4 rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50 p-6 sm:flex-row sm:items-center sm:p-7">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-md">
            <CheckCircle2 size={25} />
          </div>

          <div>
            <h3 className="text-lg font-bold text-emerald-950">
              Selection Through Common Entrance Test (CET)
            </h3>
            <p className="mt-1 text-sm leading-7 text-emerald-900/80">
              Admission shall be granted strictly on the basis of merit
              secured in the Common Entrance Test conducted by H.N.B. Garhwal
              University.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
