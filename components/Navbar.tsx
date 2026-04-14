"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  }, [isOpen]);

  const navLinks = [
    { name: "Página Inicial", href: "/" },
    { name: "História", href: "/historia" },
    { name: "Vinhos", href: "/vinhos" },
    { name: "Visitas", href: "/visitas" },
    { name: "Novidades", href: "/novidades" },
    { name: "Fotos", href: "/fotos" },
  ];

  return (
    <header className="w-[90%] mx-auto flex justify-between items-center py-5 relative z-50">
      <Link href="/">
        <Image
          src="/img/logo.png"
          alt="Logo Vinicola Vale das Colinas"
          width={50}
          height={50}
          className="h-[50px] w-auto"
        />
      </Link>

      <button
        className="md:hidden text-2xl cursor-pointer z-[1001]"
        onClick={toggleMenu}
        aria-label="Menu"
      >
        <i className={`fas ${isOpen ? "fa-times" : "fa-bars"}`}></i>
      </button>

      <nav
        className={`${
          isOpen ? "right-0" : "-right-full"
        } fixed top-0 w-[70%] h-screen bg-white flex flex-col pt-20 shadow-[-2px_0_10px_rgba(0,0,0,0.1)] transition-[right] duration-300 md:static md:w-auto md:h-auto md:bg-transparent md:flex-row md:pt-0 md:shadow-none md:gap-[15px] z-1000`}
      >
        {navLinks.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            onClick={() => setIsOpen(false)}
            className={`text-black font-light py-5 px-[30px] border-b border-[#f0f0f0] md:py-2 md:px-3 md:border-none md:rounded-md hover:opacity-70 transition-opacity ${
              pathname === link.href ? "text-[#ca883e]" : ""
            }`}
          >
            {link.name}
          </Link>
        ))}
      </nav>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[999]"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </header>
  );
}
