
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  GraduationCap,
  Landmark,
  ShieldCheck,
  Users,
} from "lucide-react";

const leaders = [
  {
    name: "Prof. Shri Prakash Singh",
    designation: "Hon'ble Vice Chancellor",
    role: "Vice Chancellor",
    image: "/images/leadership/vice-chancellor.webp",
    description:
      "Prof. Shri Prakash Singh is the Hon'ble Vice Chancellor of H.N.B. Garhwal University. Under his dynamic and visionary leadership, the Free Coaching Scheme for Civil Services (FCSCS) strives to empower Scheduled Caste students by providing quality coaching, academic guidance, and mentorship for Civil Services and other competitive examinations. His commitment to educational equity and social empowerment continues to inspire students toward excellence, leadership, and meaningful participation in nation-building.",
    icon: Landmark,
    featured: true,
  },
  {
    name: "Prof. M.M. Semwal",
    designation: "Nodal Officer, FCSCS",
    role: "Nodal Officer",
    image: "/images/leadership/nodal-officer.jpg",
    description:
      "Prof. M.M. Semwal is the Nodal Officer of the Free Coaching Scheme for Civil Services (FCSCS), ensuring the effective implementation of the scheme and providing academic guidance and mentorship to Scheduled Caste students aspiring to excel in UPSC, State PSC, and other competitive examinations.",
    icon: ShieldCheck,
    featured: false,
  },
  {
    name: "Prof. Mehendra Babu",
    designation: "Deputy Nodal Officer, FCSCS",
    role: "Deputy Nodal Officer",
    image: "/images/leadership/deputy-nodal-officer.png",
    description:
      "Prof. Mehendra Babu serves as the Deputy Nodal Officer of the Free Coaching Scheme for Civil Services (FCSCS), assisting in the smooth implementation of the scheme and supporting students through guidance, mentorship, and academic encouragement for success in UPSC, State PSC, and other competitive examinations.",
    icon: GraduationCap,
    featured: false,
  },
];

export default function LeadershipSection() {
  return (
    <section
      id="leadership"
      className="relative overflow-hidden bg-gradient-to-br from-[#F5F8FC] via-white to-[#F8F3E9] py-1 md:py-8 lg:py-2"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-blue-200/30 to-cyan-200/10 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-gradient-to-tr from-amber-200/25 to-emerald-100/20 blur-3xl" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-4xl text-center"
        >
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#B18B43]" />

            <span className="bg-gradient-to-r from-[#A17D3D] to-[#087F78] bg-clip-text text-[11px] font-bold uppercase tracking-[0.25em] text-transparent">
              Our Leadership
            </span>

            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#087F78]" />
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-[-0.04em] text-[#102D46] sm:text-5xl md:text-6xl">
            Guiding Excellence
            <br />
            <span className="bg-gradient-to-r from-[#B18B43] via-[#C49B50] to-[#087F78] bg-clip-text text-transparent">
              and Empowerment
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-3xl text-sm leading-8 text-[#687785] md:text-base">
            At H.N.B. Garhwal University, the commitment to educational
            inclusion and social empowerment continues through visionary
            leadership and academic excellence. Under the guidance of our
            Hon'ble Vice Chancellor, FCSCS Nodal Officer, and FCSCS Deputy
            Nodal Officer, the Free Coaching Scheme for Civil Services
            (FCSCS) is dedicated to supporting Scheduled Caste (SC) students
            by providing free, high-quality coaching, mentorship, and
            academic resources for Civil Services and other State
            competitive examinations.
          </p>

          <p className="mx-auto mt-4 max-w-3xl text-sm leading-8 text-[#687785] md:text-base">
            FCSCS aims to nurture talent, build confidence, and create equal
            opportunities for deserving students by strengthening their
            academic and competitive abilities. Through expert guidance
            and a student-centered learning environment, the scheme promotes
            social justice, leadership, and greater representation of SC
            communities in public administration and governance.
          </p>
        </motion.div>

        {/* Leadership Cards */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">

          {leaders.map((leader, index) => {
            const Icon = leader.icon;

            return (
              <motion.article
                key={leader.name}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.15,
                }}
                className={`group relative overflow-hidden rounded-2xl border border-white/80 bg-white/80 shadow-[0_10px_40px_rgba(16,45,70,0.06)] backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(16,45,70,0.12)] ${
                  leader.featured ? "lg:-translate-y-3" : ""
                }`}
              >
                {/* Top Gradient */}
                <div
                  className={`absolute inset-x-0 top-0 h-2 bg-gradient-to-r ${
                    index === 0
                      ? "from-[#102D46] via-[#245477] to-[#087F78]"
                      : index === 1
                      ? "from-[#087F78] via-[#38A99A] to-[#B18B43]"
                      : "from-[#B18B43] via-[#D8B46A] to-[#087F78]"
                  }`}
                />

                {/* Image Area */}
                <div className="relative px-6 pt-8">
                  <div className="relative mx-auto aspect-[4/4.2] w-full max-w-[280px] overflow-hidden rounded-xl bg-gradient-to-br from-[#EAF1F8] via-[#F6F5EF] to-[#E4F2EE]">
                    <Image
                      src={leader.image}
                      alt={leader.name}
                      fill
                      sizes="(max-width: 1024px) 280px, 280px"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Image Overlay */}
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#102D46]/20 to-transparent" />
                  </div>

                  {/* Role Label */}
                  <div className="relative mx-auto -mt-5 flex w-fit items-center gap-2 rounded-full border border-white/80 bg-white px-5 py-2.5 shadow-lg">
                    <Icon size={15} className="text-[#B18B43]" />

                    <span className="text-[10px] font-bold uppercase tracking-[0.13em] text-[#102D46]">
                      {leader.role}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="px-6 pb-8 pt-7 sm:px-7">
                  <div className="mb-4 text-center">
                    <h3 className="text-xl font-bold leading-snug text-[#102D46]">
                      {leader.name}
                    </h3>

                    <p className="mt-2 text-xs font-semibold tracking-wide text-[#A17D3D]">
                      {leader.designation}
                    </p>
                  </div>

                  <div className="mx-auto mb-5 h-[2px] w-12 rounded-full bg-gradient-to-r from-[#B18B43] to-[#087F78]" />

                  <p className="text-justify text-[13px] leading-[1.9] text-[#71808E]">
                    {leader.description}
                  </p>

                  <div className="mt-7 flex items-center justify-between border-t border-[#E9EDF0] pt-5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#A1AAB3]">
                      HNBGU • FCSCS
                    </span>

                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#102D46] to-[#087F78] text-white transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight size={17} />
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mt-20 overflow-hidden rounded-2xl bg-gradient-to-r from-[#102D46] via-[#174666] to-[#087F78] px-7 py-10 text-center shadow-xl shadow-blue-950/10 sm:px-12 md:py-14"
        >
          <div className="pointer-events-none absolute -right-16 -top-32 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full border border-[#D8B46A]/20" />

          <div className="relative mx-auto max-w-3xl">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#E8C987]">
              <Users size={23} />
            </div>

            <h3 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
              Leadership That Inspires.
              <br />
              Guidance That Empowers.
            </h3>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/70">
              Together, we strive to create an environment where every
              aspiring student gets the guidance and opportunity to
              pursue their ambitions.
            </p>

            <div className="mx-auto mt-7 h-1 w-16 rounded-full bg-gradient-to-r from-[#D8B46A] to-[#38A99A]" />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
