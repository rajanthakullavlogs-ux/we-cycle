"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Need a Bike", href: "/need-bike" },
    { name: "Volunteer", href: "/volunteer" },
    { name: "Partners", href: "/partners" },
    { name: "Gallery", href: "/gallery" },
    { name: "News", href: "/news" },
  ];

  return (
    <nav className="bg-surface sticky top-0 w-full border-b-2 border-primary shadow-sm z-50">
      <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 max-w-container-max mx-auto">
        <Link href="/" className="flex items-center">
          <Image src="/logo.png" alt="We-Cycle Logo" width={150} height={50} className="object-contain" />
        </Link>
        
        <div className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-primary font-bold border-b-4 border-secondary-container"
                    : "text-on-surface hover:text-secondary-container"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        <div className="hidden md:flex items-center space-x-4">
          <Link href="/contact" className="font-label-btn text-label-btn bg-transparent border-2 border-[#0098DA] text-[#0098DA] px-6 py-2 rounded-full hover:bg-surface-container-low transition-colors duration-200">
            Contact
          </Link>
          <Link href="/donate-money" className="font-label-btn text-label-btn bg-[#0098DA] text-on-primary border-b-2 border-[#006C9C] px-6 py-2 rounded-full hover:bg-secondary-container transition-colors duration-200 shadow-sm">
            Donate
          </Link>
        </div>

        <button 
          className="md:hidden text-primary"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
            {isMenuOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-surface border-t border-surface-variant flex flex-col px-margin-mobile py-4 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-on-surface font-medium hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex flex-col space-y-2 mt-4 pt-4 border-t border-surface-variant">
            <Link href="/contact" className="text-center font-label-btn text-[#0098DA] border-2 border-[#0098DA] py-2 rounded-full">Contact</Link>
            <Link href="/donate-money" className="text-center font-label-btn bg-[#0098DA] text-white py-2 rounded-full">Donate</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
