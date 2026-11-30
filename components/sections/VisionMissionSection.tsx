
"use client";

import { motion } from "framer-motion";
import {
  Eye,
  Target,
  GraduationCap,
  Users,
  BookOpen,
  Scale,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const sections = [
  {
    label: "OUR VISION",
    title: "Equal Opportunities.",
    highlight: "Limitless Possibilities.",
    description: [
      "The vision of the Free Coaching Scheme for Civil Services for Scheduled Caste (SC) students is to provide equal educational opportunities and quality coaching facilities to Scheduled Caste students preparing for Civil Services examinations. The scheme seeks to reduce social and economic disadvantages by offering free guidance, study materials, mentorship, and academic support to deserving candidates.",
      "The scheme also aims to increase the participation and representation of Scheduled Caste (SC) students in administrative services and governance. By empowering students through education and competitive preparation, it promotes social justice, confidence, leadership, and inclusive development in society.",
    ],
    icon: Eye,
    iconBg: "from-blue-600 to-cyan-500",
    background: "from-[#EAF2FC] via-white to-[#E3F5F4]",
    accent: "text-[#17628A]",
    number: "01",
    points: [
      "Equal educational opportunities",
      "Greater representation in administration",
      "Social justice and inclusive development",
    ],
  },
  {
    label: "OUR MISSION",
    title: "Empowering Aspirants.",
    highlight: "Building Leaders.",
    description: [
      "The mission of the Free Coaching Scheme for Civil Services for Scheduled Caste (SC) students is to provide accessible, affordable, and high-quality coaching support to Scheduled Caste aspirants preparing for Civil Services and other competitive examinations. The scheme focuses on creating an enabling academic environment through expert guidance, study materials, mock tests, and mentorship.",
      "The mission also seeks to empower SC students by enhancing their knowledge, confidence, and competitive skills so that they can successfully participate in public service examinations. Through this initiative, the scheme aims to promote social equality, educational empowerment, and greater representation of Scheduled Caste (SC) communities in government administration.",
    ],
    icon: Target,
    iconBg: "from-emerald-600 to-teal-500",
    background: "from-[#EAF7F1] via-white to-[#F5F0E4]",
    accent: "text-[#087F78]",
    number: "02",
    points: [
      "Expert guidance and mentorship",
      "Knowledge and competitive skills",
      "Educational empowerment and equality",
    ],
  },
];

const values = [
  {
    icon: GraduationCap,
    title: "Education",
    description: "Quality learning opportunities for every deserving aspirant.",
    color: "bg-blue-50 text-blue-700",
  },
  {
    icon: Scale,
    title: "Equality",
    description: "Promoting fairness, inclusion and social justice.",
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    icon: Users,
    title: "Empowerment",
    description: "Building confidence, leadership and representation.",
    color: "bg-amber-50 text-amber-700",
  },
];

export default function VisionMissionSection() {
  return (
    <section
      id="vision-mission"
      className="relative overflow-hidden bg-gradient-to-br from-[#F8FAFD] via-white to-[#F8F4EB] pt-5 pb-16 md:pb-20"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-200/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-amber-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">

        {/* Section Intro */}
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
              Our Purpose & Direction
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-[#102D46] sm:text-4xl md:text-5xl">
            Driven by Purpose.
            <span className="block bg-gradient-to-r from-[#B18B43] to-[#087F78] bg-clip-text text-transparent">
              Guided by Values.
            </span>
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#71808E] md:text-base">
            Our vision and mission reflect our commitment to educational
            inclusion, equal opportunities and the empowerment of
            aspiring students.
          </p>
        </motion.div>

        {/* Vision and Mission Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

          {sections.map((section, index) => {
            const Icon = section.icon;

            return (
              <motion.article
                key={section.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`group relative overflow-hidden rounded-3xl border border-white bg-gradient-to-br ${section.background} p-6 shadow-[0_12px_45px_rgba(16,45,70,0.05)] transition-all duration-500 hover:-translate-y-1 hover:shadow-xl sm:p-8 lg:p-9`}
              >
                {/* Decorative Circle */}
                <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/80 transition-transform duration-700 group-hover:scale-125" />

                <div className="relative">

                  {/* Top */}
                  <div className="mb-8 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${section.iconBg} text-white shadow-lg`}>
                        <Icon size={24} />
                      </div>

                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A17D3D]">
                          {section.label}
                        </span>
                        <p className="mt-1 text-xs text-[#8995A0]">
                          FCSCS • HNBGU
                        </p>
                      </div>
                    </div>

                    <span className="text-4xl font-bold tracking-tighter text-[#102D46]/10 sm:text-5xl">
                      {section.number}
                    </span>
                  </div>

                  {/* Heading */}
                  <h3 className="text-2xl font-bold leading-tight tracking-tight text-[#102D46] sm:text-3xl">
                    {section.title}
                    <span className={`mt-1 block ${section.accent}`}>
                      {section.highlight}
                    </span>
                  </h3>

                  {/* Paragraphs */}
                  <div className="mt-6 space-y-4 text-sm leading-[1.9] text-[#687785]">
                    {section.description.map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>

                  {/* Key Points */}
                  <div className="mt-7 border-t border-[#102D46]/10 pt-6">
                    <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-[#A17D3D]">
                      Key Focus Areas
                    </p>

                    <div className="space-y-3">
                      {section.points.map((point) => (
                        <div key={point} className="flex items-center gap-3">
                          <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${section.iconBg} text-white`}>
                            <ArrowUpRight size={12} />
                          </span>

                          <span className="text-xs font-medium text-[#526575] sm:text-sm">
                            {point}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12"
        >
          <div className="mb-7 flex items-center gap-3">
            <Sparkles size={17} className="text-[#B18B43]" />
            <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-[#102D46]">
              Our Core Values
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="group flex items-start gap-4 rounded-2xl border border-[#E9EDF0] bg-white/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6"
                >
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${value.color}`}>
                    <Icon size={23} />
                  </div>

                  <div>
                    <h4 className="text-base font-bold text-[#102D46]">
                      {value.title}
                    </h4>

                    <p className="mt-2 text-xs leading-6 text-[#7B8791]">
                      {value.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Bottom Highlight */}
        <div className="mt-12 overflow-hidden rounded-2xl bg-gradient-to-r from-[#102D46] via-[#174666] to-[#087F78] px-6 py-7 sm:px-10 sm:py-9">
          <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
            <div>
              <h3 className="text-xl font-bold text-white sm:text-2xl">
                Education for Equality. Opportunities for All.
              </h3>

              <p className="mt-2 text-sm leading-6 text-white/65">
                Building an inclusive future through learning and empowerment.
              </p>
            </div>

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#E8C987]">
              <BookOpen size={23} />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
