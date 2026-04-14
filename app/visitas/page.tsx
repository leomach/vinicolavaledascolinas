import Image from "next/image";
import Link from "next/link";
import { visits } from "@/data/vinicola";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Visitas e Experiências | Vinícola Vale das Colinas",
  description: "Agende sua visita à Vinícola Vale das Colinas em Garanhuns. Oferecemos visitas guiadas, simples, técnicas e ensaios fotográficos em um cenário deslumbrante.",
  keywords: ["visita vinícola", "enoturismo Garanhuns", "degustação de vinhos", "piquenique vinícola", "passeio parreiral", "Garanhuns turismo"],
  openGraph: {
    title: "Experiências Únicas em Garanhuns | Vinícola Vale das Colinas",
    description: "Viva momentos inesquecíveis com nossas visitas guiadas, degustações e a beleza natural do Agreste Pernambucano.",
    images: ["/img/photos/vale05-2025-0180.webp"],
  },
};

export default function Visitas() {
  return (
    <main className="flex flex-col items-center justify-start w-full text-center">
      {/* Hero */}
      <section className="bg-[#3D0000] w-full h-[200px] md:h-[300px] flex flex-col justify-center items-center text-white">
        <div className="flex flex-col justify-center items-center">
          <div className="flex flex-col justify-start items-start">
            <p className="text-[1.2em] md:text-[1.7em] text-left mb-0">
              Conheça nossos tipos de
            </p>
            <h1 className="uppercase text-[3.9em] md:text-[7.9em] leading-[2.8rem] md:leading-[5.8rem] font-bold">
              Visitas
            </h1>
          </div>
        </div>
      </section>

      {/* Parte 1 */}
      <section className="bg-[rgba(219,182,121,0.35)] flex flex-col md:flex-column justify-evenly items-center h-auto md:h-[800px] w-full p-[50px_20px] text-[#3D0000]">
        <div className="relative w-4/5 md:w-1/2 h-[300px] md:h-[500px] mb-5 md:mb-0">
          <Image
            src="/img/logo.png"
            alt="Logo oficial da Vinícola Vale das Colinas"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain"
          />
        </div>
        <div className="flex flex-col md:flex-row justify-center items-start w-4/5 md:w-1/2 gap-5 font-bold text-center md:text-left">
          <p className="text-justify md:text-right text-[1.2rem] w-full md:w-[45%]">
            Visitar a Vinícola Vale das Colinas é uma viagem fascinante pelo
            patrimônio cultural de Garanhuns-PE e pela tradição do vinho
            brasileiro, a apenas 5 minutos de Garanhuns.
          </p>
          <p className="text-justify md:text-left text-[#835726] text-base w-full md:w-[45%]">
            Estaremos funcionando em instalações provisórias até início do
            próximo ano. De antemão pedimos desculpas pela pequena estrutura que
            podemos oferecer aos nossos clientes. Todo o processo de
            vinificação dos nossos rótulos já são realizados em nossa cantina,
            entretanto, nossos espaços para eventos e restaurante ainda
            encontram-se em fase de construção. <br />
            <br />
            Funcionamos nas sextas das 12 às 18 horas e nos sábados e domingos
            das 10 às 18 horas.
          </p>
        </div>
      </section>

      {/* Parte 2 */}
      <section className="bg-[rgba(219,182,121,0.35)] flex flex-col justify-center items-center h-auto md:min-h-[600px] w-full p-[50px_20px] text-[#3D0000]">
        <h2 className="sr-only">Nossas Opções de Visita</h2>
        {visits.map((visit) => (
          <div key={visit.id} className="w-full flex flex-col items-center">
            <hr className="w-4/5 md:w-[80%] h-[1px] bg-[#3D0000] border-none" aria-hidden="true" />
            <Link
              href={`/visitas/${visit.id}`}
              className="no-underline w-full flex flex-col justify-center items-center text-[#3D0000] group"
              aria-label={`Ver detalhes da ${visit.name}`}
            >
              <div className="flex flex-col md:flex-row justify-between items-center w-4/5 md:w-[70%] gap-5 py-5 group-hover:opacity-70 transition-opacity">
                <h3 className="text-[1.7rem] md:text-[1.4rem] w-[90%] md:w-[45%] leading-[1.7rem] text-center md:text-left uppercase font-bold">
                  {visit.name}
                </h3>
                <div
                  className="flex flex-row flex-wrap justify-center md:justify-start items-center w-[90%] md:w-[50%] gap-[10px] md:gap-5 text-[1.4rem]"
                  dangerouslySetInnerHTML={{ __html: visit.includesHtml }}
                />
              </div>
            </Link>
          </div>
        ))}
        <hr className="w-4/5 md:w-[80%] h-[1px] bg-[#3D0000] border-none" aria-hidden="true" />
      </section>
    </main>
  );
}
