
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  GraduationCap,
  ChevronRight,
} from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/#about" },
  { name: "Our Leadership", href: "/#leadership" },
  { name: "Vision & Mission", href: "/#vision-mission" },
  { name: "Our Faculty", href: "/#faculty" },
];

const schemeLinks = [
  { name: "FCSCS Classes", href: "/#classes" },
  { name: "Selection Procedure", href: "/#selection" },
  { name: "Eligibility Criteria", href: "/#eligibility" },
  { name: "Contact Us", href: "/#contact" },
];

const MAP_URL =
  "https://www.google.com/maps/place/AMBEDKAR+CENTRE+OF+EXCELLENCE/@30.2237506,78.8001687,17z/data=!4m6!3m5!1s0x3909a5b55cf13d19:0xada4e9ac13f2f3d9!8m2!3d30.223746!4d78.8027436!16s%2Fg%2F11khsxvb_y?entry=tts&g_ep=EgoyMDI2MDcxNS4wIPu8ASoASAFQAw%3D%3D&skid=bfd60542-6933-4663-86c7-332d74345ab8";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0b2033] text-white">

      {/* Top Gradient Border */}
      <div className="h-1 w-full bg-gradient-to-r from-[#B18B43] via-[#E8C987] to-[#087f78]" />

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Main Footer Grid */}
        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-4 lg:gap-10 lg:py-16">

          {/* HNBGU + FCSCS Branding */}
          <div>
            <div className="flex items-center gap-4">

              {/* HNBGU Logo */}
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white p-2 shadow-lg">
                <Image
                  src="/images/social-welfare-logo.jpg"
                  alt="Hemvati Nandan Bahuguna Garhwal University Logo"
                  width={80}
                  height={80}
                  className="h-full w-full object-contain"
                />
              </div>

              {/* FCSCS Identity */}
              <div>
                <h3 className="text-2xl font-black tracking-wide text-white">
                  FCSCS
                </h3>

                <p className="mt-1 text-xs font-semibold leading-relaxed text-[#D8B46A]">
                  Free Coaching Scheme
                  <br />
                  for Civil Services
                </p>
              </div>
            </div>

            {/* University Name */}
            <div className="mt-6">
              <h4 className="text-base font-bold leading-relaxed text-white">
                Hemvati Nandan Bahuguna Garhwal University
              </h4>

              <p className="mt-2 text-xs font-semibold text-teal-300">
                A Central University
              </p>
            </div>

            {/* Description */}
            <p className="mt-4 text-sm leading-7 text-slate-300">
              The Free Coaching Scheme for Civil Services (FCSCS) is an
              initiative of H.N.B. Garhwal University providing free coaching
              support to eligible Scheduled Caste students preparing for
              Civil Services examinations.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/10 px-4 py-2 text-xs font-semibold text-teal-200">
              <GraduationCap size={16} />
              Education • Empowerment • Excellence
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base font-bold text-white">
              Quick Links
            </h4>

            <div className="mt-3 h-[2px] w-12 rounded-full bg-[#D8B46A]" />

            <ul className="mt-6 space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-[#E8C987]"
                  >
                    <ChevronRight
                      size={15}
                      className="text-teal-400 transition-transform group-hover:translate-x-1"
                    />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Scheme Information */}
          <div>
            <h4 className="text-base font-bold text-white">
              Scheme Information
            </h4>

            <div className="mt-3 h-[2px] w-12 rounded-full bg-[#D8B46A]" />

            <ul className="mt-6 space-y-4">
              {schemeLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-[#E8C987]"
                  >
                    <ChevronRight
                      size={15}
                      className="text-teal-400 transition-transform group-hover:translate-x-1"
                    />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-base font-bold text-white">
              Contact Information
            </h4>

            <div className="mt-3 h-[2px] w-12 rounded-full bg-[#D8B46A]" />

            <div className="mt-6 space-y-5">

              {/* Nodal Officer */}
              <div>
                <p className="text-sm font-bold text-white">
                  Prof. M.M. Semwal
                </p>

                <p className="mt-1 text-xs text-teal-300">
                  Nodal Officer, FCSCS
                </p>
              </div>

              {/* Phone */}
              <a
                href="tel:+919412079266"
                className="flex items-start gap-3 text-sm text-slate-300 transition-colors hover:text-[#E8C987]"
              >
                <Phone
                  size={18}
                  className="mt-0.5 shrink-0 text-teal-400"
                />

                <span>+91-9412079266</span>
              </a>

              {/* Email */}
              <a
                href="mailto:mmsemwal@gmail.com"
                className="flex items-start gap-3 text-sm text-slate-300 transition-colors hover:text-[#E8C987]"
              >
                <Mail
                  size={18}
                  className="mt-0.5 shrink-0 text-teal-400"
                />

                <span className="break-all">
                  mmsemwal@gmail.com
                </span>
              </a>

              {/* University Address */}
              <a
                href={MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 text-sm leading-6 text-slate-300 transition-colors hover:text-[#E8C987]"
              >
                <MapPin
                  size={19}
                  className="mt-1 shrink-0 text-teal-400"
                />

                <span>
                  Chauras Campus, Srinagar, Naur,
                  Uttarakhand – 246174, India

                  <span className="mt-2 flex items-center gap-1 text-xs font-semibold text-[#D8B46A]">
                    View Location
                    <ArrowUpRight size={13} />
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* University Identity Bar */}
        <div className="border-t border-white/10 py-6">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">

            <div>
              <p className="text-sm font-bold text-white">
                HEMVATI NANDAN BAHUGUNA GARHWAL UNIVERSITY
              </p>

              <p className="mt-1 text-xs text-slate-400">
                A Central University • Srinagar, Uttarakhand, India
              </p>
            </div>

            <a
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-slate-200 transition-all hover:border-teal-400/50 hover:bg-white/5 hover:text-teal-200"
            >
              <MapPin size={15} />
              University Location
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 py-5">
          <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row">

            <p className="text-xs leading-6 text-slate-400">
              © 2026 Free Coaching Scheme for Civil
              Services (FCSCS). All Rights Reserved.
            </p>

            <p className="text-xs text-slate-400">
              Hemvati Nandan Bahuguna Garhwal University A Central University • Srinagar, Uttarakhand, India
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}
