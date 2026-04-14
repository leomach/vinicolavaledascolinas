import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const navLinks = [
    { name: "Página Inicial", href: "/" },
    { name: "História", href: "/historia" },
    { name: "Vinhos", href: "/vinhos" },
    { name: "Visitas", href: "/visitas" },
    { name: "Novidades", href: "/novidades" },
    { name: "Fotos", href: "/fotos" },
  ];

  return (
    <footer className="bg-[#333] text-white p-10 text-center flex flex-col md:flex-row justify-center items-center gap-7.5 w-full mt-auto">
      <Image
        src="/img/logocomplete.png"
        alt="Logo Vale das Colinas"
        width={150}
        height={70}
        className="h-[70px] w-auto md:w-[100px]"
      />
      <div className="hidden md:block w-[1px] h-[70px] bg-[#eee]"></div>
      <div className="flex flex-col items-center md:items-start w-full md:w-[60%]">
        <nav className="flex flex-col md:flex-row gap-[15px] md:gap-[30px] w-full md:w-auto my-5 md:my-0">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-white hover:opacity-70 transition-opacity"
            >
              {link.name}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col md:flex-row justify-between w-full items-center md:items-end">
          <p className="text-center md:text-left text-[0.9em] mt-2.5">
            © 2025 Vale das Colinas. Todos os direitos reservados.
          </p>
          <Link href="/admin/login" className="text-[0.6em] text-gray-200 hover:text-gray-100 mt-2 md:mt-0 opacity-40 hover:opacity-100 transition-opacity">
            Acesso Restrito
          </Link>
        </div>
      </div>
    </footer>
  );
}
