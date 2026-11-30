
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/#about" },
  { name: "Our Leadership", href: "/#leadership" },
  { name: "Vision & Mission", href: "/#vision-mission" },
  { name: "FCSCS Classes", href: "/#classes" },
  { name: "Selection Procedure", href: "/#selection" },
  { name: "Eligibility", href: "/#eligibility" },
  { name: "Our Faculty", href: "/#faculty" },
  { name: "Contact Us", href: "/#contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full bg-white">
      {/* University Identity Section */}
      <div className="border-b border-gray-200">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-4 lg:px-12 lg:py-5">

          {/* Social Welfare Logo */}
          <div className="flex shrink-0 items-center">
            <Image
              src="/images/hnbgu-logo.jpg"
              alt="Hemvati Nandan Bahuguna Garhwal University Logo"
              width={100}
              height={100}
              priority
              className="h-[72px] w-[72px] object-contain sm:h-[88px] sm:w-[88px] lg:h-[105px] lg:w-[105px]"
            />
          </div>

          {/* Scheme Title */}
          <div className="flex flex-1 flex-col items-center text-center">
            <h1 className="text-base font-bold leading-tight text-[#102D46] sm:text-xl md:text-2xl lg:text-[28px]">
              Free Coaching Scheme for Civil Services
            </h1>

            <p className="mt-2 text-xs font-medium leading-relaxed text-gray-600 sm:text-sm md:text-base">
              Hemvati Nandan Bahuguna Garhwal University (A Central University)<br/> Srinagar, Uttarakhand, 246174, India
            </p>

            <div className="mt-2 h-[3px] w-16 rounded-full bg-[#D8B46A] sm:w-24" />
          </div>

          {/* HNBGU Logo */}
          <div className="flex shrink-0 items-center">
             <Image
              src="/images/social-welfare-logo.jpg"
              alt="Uttarakhand Social Welfare Department"
              width={100}
              height={100}
              priority
              className="h-[72px] w-[72px] object-contain sm:h-[88px] sm:w-[88px] lg:h-[105px] lg:w-[105px]"
            />
            
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="relative z-50 bg-[#102D46]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 lg:px-12">

          {/* Desktop Navigation */}
          <div className="hidden w-full items-center justify-center gap-1 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="group relative px-4 py-[19px] text-[14px] font-medium text-white/90 transition-colors duration-300 hover:text-[#D8B46A]"
              >
                {item.name}
                <span className="absolute bottom-3 left-4 right-4 h-[2px] origin-left scale-x-0 bg-[#D8B46A] transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex w-full items-center justify-between py-3 lg:hidden">
            <span className="text-sm font-semibold tracking-wide text-white">
              MENU
            </span>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-white/20 text-white transition-colors hover:bg-white/10"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`absolute left-0 top-full w-full overflow-hidden bg-[#102D46] shadow-xl transition-all duration-300 lg:hidden ${
            isOpen
              ? "visible max-h-[500px] opacity-100"
              : "invisible max-h-0 opacity-0"
          }`}
        >
          <div className="mx-auto max-w-[1440px] px-5 pb-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between border-b border-white/10 py-3.5 text-sm font-medium text-white/90 transition-colors hover:text-[#D8B46A]"
              >
                {item.name}
                <ChevronDown size={15} className="-rotate-90 text-white/40" />
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
