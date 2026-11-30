
"use client";

import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Navigation,
  UserRound,
  Building2,
  GraduationCap,
  ArrowUpRight,
  Landmark,
} from "lucide-react";

const CONTACT_NUMBER = "+91-9412079266";
const EMAIL = "mmsemwal@gmail.com";
const MAP_URL = "https://www.google.com/maps/place/AMBEDKAR+CENTRE+OF+EXCELLENCE/@30.2237506,78.8001687,17z/data=!4m6!3m5!1s0x3909a5b55cf13d19:0xada4e9ac13f2f3d9!8m2!3d30.223746!4d78.8027436!16s%2Fg%2F11khsxvb_y?entry=tts&g_ep=EgoyMDI2MDcxNS4wIPu8ASoASAFQAw%3D%3D&skid=bfd60542-6933-4663-86c7-332d74345ab8";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#f3f7fa] to-[#f8f5ed] pt-5 pb-16 md:pb-20"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-teal-200/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-teal-800">
            <Mail size={15} />
            Get in Touch
          </span>

          <h2 className="mt-5 text-3xl font-black tracking-tight text-[#102d46] sm:text-4xl lg:text-5xl">
            Contact{" "}
            <span className="bg-gradient-to-r from-blue-700 via-teal-600 to-emerald-600 bg-clip-text text-transparent">
              Us
            </span>
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
            For information and assistance regarding the Free Coaching Scheme
            for Civil Services, please contact the Nodal Officer.
          </p>
        </motion.div>

        {/* Main Contact Layout */}
        <div className="grid gap-7 lg:grid-cols-5">

          {/* Contact Person Card */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#102d46] via-[#174666] to-[#087f78] p-7 text-white shadow-xl sm:p-9 lg:col-span-2"
          >
            {/* Decorative Elements */}
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border-[35px] border-white/5" />
            <div className="absolute -bottom-20 -left-12 h-56 w-56 rounded-full bg-teal-300/10 blur-3xl" />

            <div className="relative">
              <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 shadow-lg backdrop-blur-sm">
                <UserRound size={32} className="text-amber-200" />
              </div>

              <span className="text-xs font-bold uppercase tracking-[0.18em] text-teal-200">
                Contact Person
              </span>

              <h3 className="mt-3 text-3xl font-black">
                Prof. M.M. Semwal
              </h3>

              <p className="mt-2 text-base font-medium text-blue-100">
                Nodal Officer, FCSCS
              </p>

              <div className="my-8 h-px bg-white/20" />

              {/* Phone */}
              <a
                href="tel:+919412079266"
                className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 transition-all hover:bg-white/20"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 text-emerald-200">
                  <Phone size={22} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-blue-100">
                    Contact Number
                  </p>
                  <p className="mt-1 text-base font-bold text-white">
                    {CONTACT_NUMBER}
                  </p>
                </div>

                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-white/60 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>

              {/* Email */}
              <a
                href={`mailto:${EMAIL}`}
                className="group mt-4 flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 transition-all hover:bg-white/20"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 text-amber-200">
                  <Mail size={22} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-blue-100">
                    Email Address
                  </p>
                  <p className="mt-1 break-all text-sm font-bold text-white sm:text-base">
                    {EMAIL}
                  </p>
                </div>

                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-white/60 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>

              <div className="mt-8 flex items-center gap-3 text-sm text-blue-100">
                <GraduationCap size={20} className="shrink-0 text-amber-200" />
                <span>Free Coaching Scheme for Civil Services</span>
              </div>
            </div>
          </motion.div>

          {/* University Address Card */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-white p-7 shadow-[0_10px_35px_rgba(15,40,65,0.05)] sm:p-9 lg:col-span-3"
          >
            <div>
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-100 to-orange-100 text-amber-700">
                <Building2 size={27} />
              </div>

              <span className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
                University Address
              </span>

              <h3 className="mt-3 text-2xl font-black leading-tight text-[#102d46] sm:text-3xl">
                Free Coaching Scheme for Civil Services
              </h3>

              <p className="mt-3 font-bold text-slate-700">
                HEMVATI NANDAN BAHUGUNA GARHWAL UNIVERSITY
              </p>

              <span className="mt-2 inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
                A Central University
              </span>
            </div>

            <div className="flex items-start gap-4 rounded-2xl bg-gradient-to-r from-blue-50 to-teal-50 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-teal-700 shadow-sm">
                <MapPin size={22} />
              </div>

              <div>
                <h4 className="font-bold text-[#102d46]">
                  Campus Location
                </h4>

                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Chauras Campus, Srinagar, Naur, Uttarakhand – 246174, India
                </p>
              </div>
            </div>

            {/* Location Action */}
            <a
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-auto flex items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#102d46] to-[#087f78] p-5 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15">
                  <Navigation size={23} />
                </div>

                <div>
                  <p className="font-bold">Find Us on Google Maps</p>
                  <p className="mt-1 text-xs text-blue-100">
                    Get directions to the university campus
                  </p>
                </div>
              </div>

              <ArrowUpRight
                size={22}
                className="shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>

            <div className="flex items-center gap-3 border-t border-slate-100 pt-5 text-sm text-slate-500">
              <Landmark size={18} className="shrink-0 text-teal-700" />
              <span>Hemvati Nandan Bahuguna Garhwal University</span>
            </div>
          </motion.div>
        </div>

        {/* Bottom Contact Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 via-orange-50 to-yellow-50 p-6 text-center sm:p-8"
        >
          <h3 className="text-xl font-bold text-[#713f12]">
            Need More Information?
          </h3>

          <p className="mx-auto mt-2 max-w-2xl text-sm leading-7 text-amber-950/75">
            For queries related to the Free Coaching Scheme for Civil Services
            (FCSCS), please get in touch with the Nodal Officer.
          </p>

          <a
            href="tel:+919412079266"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#102d46] to-[#087f78] px-6 py-3 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-1 hover:shadow-lg"
          >
            <Phone size={17} />
            Contact Nodal Officer
          </a>
        </motion.div>

      </div>
    </section>
  );
}
