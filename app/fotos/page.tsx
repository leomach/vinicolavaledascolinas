import { Metadata } from "next";
import Gallery from "@/components/Gallery";

export const metadata: Metadata = {
  title: "Galeria de Fotos | Vinícola Vale das Colinas",
  description: "Explore a beleza da Vinícola Vale das Colinas em nossa galeria de fotos. Veja nossas paisagens, vinhedos e momentos especiais.",
  keywords: ["vinícola", "fotos", "galeria", "Garanhuns", "Pernambuco", "turismo", "vinhos"],
};

export default function Fotos() {
  return (
    <main className="flex flex-col items-center justify-start w-full text-center">
      {/* Hero */}
      <section className="bg-[#3D0000] w-full h-[200px] md:h-[300px] flex flex-col justify-center items-center text-white">
        <div className="flex flex-col justify-center items-center">
          <div className="flex flex-col justify-start items-start">
            <p className="text-[1.2em] md:text-[1.7em] text-left mb-0">Nossa</p>
            <h1 className="uppercase text-[3.9em] md:text-[7.9em] leading-[2.8rem] md:leading-[5.8rem] font-bold">
              Galeria
            </h1>
          </div>
        </div>
      </section>

      <section className="w-full bg-white">
        <Gallery />
      </section>
    </main>
  );
}
