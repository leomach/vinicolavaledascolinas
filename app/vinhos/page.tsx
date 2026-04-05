import Image from "next/image";
import { wines } from "@/data/vinicola";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nossos Vinhos | Vinícola Vale das Colinas",
  description: "Explore nossa seleção exclusiva de vinhos artesanais produzidos em Garanhuns, Pernambuco. Do Cabernet Sauvignon ao Malbec, descubra o sabor do Agreste.",
  keywords: ["vinhos pernambucanos", "vinho tinto", "vinho branco", "Cabernet Sauvignon", "Malbec", "Sauvignon Blanc", "Garanhuns", "Vinho Nobre"],
  openGraph: {
    title: "Vinhos Artesanais do Agreste | Vinícola Vale das Colinas",
    description: "Conheça nossos rótulos premiados e a história por trás de cada garrafa produzida no Agreste Pernambucano.",
    images: ["/img/photos/VinhosValeDasColinas-3607.webp"],
  },
};

export default function Vinhos() {
  return (
    <main className="flex flex-col items-center justify-start w-full text-center">
      {/* Hero */}
      <section className="bg-[#3D0000] w-full h-[200px] md:h-[300px] flex flex-col justify-center items-center text-white">
        <div className="flex flex-col justify-center items-center">
          <div className="flex flex-col justify-start items-start">
            <p className="text-[1.2em] md:text-[1.7em] text-left mb-0">Conheça nossos</p>
            <h1 className="uppercase text-[3.9em] md:text-[7.9em] leading-[2.8rem] md:leading-[5.8rem] font-bold">
              Vinhos
            </h1>
          </div>
        </div>
      </section>

      <div className="w-full">
        {wines.map((wine, index) => {
          const isEven = index % 2 === 0;
          return (
            <article
              key={wine.id}
              className={`flex flex-col ${
                isEven
                  ? "md:flex-row bg-[#3D0000] text-white"
                  : "md:flex-row-reverse bg-[rgba(219,182,121,0.35)] text-[#3D0000]"
              } justify-evenly items-center h-auto md:h-[800px] w-full p-0 md:p-[50px_20px]`}
            >
              <div className="relative h-[500px] md:h-[600px] w-full md:w-[400px]">
                <Image
                  src={wine.imageUrl}
                  alt={`Garrafa do vinho ${wine.name} - ${wine.type}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover object-bottom"
                  priority={index === 0}
                />
              </div>
              <div
                className={`flex flex-col justify-start items-start text-center w-[80%] md:w-[40%] gap-5 py-10 md:py-0 ${
                  !isEven ? "md:items-start" : ""
                }`}
              >
                <h2
                  className={`text-left uppercase text-[2em] md:text-[2.5em] font-bold ${
                    isEven ? "text-[#DBB579]" : "text-[#3D0000]"
                  }`}
                >
                  {wine.name}
                </h2>
                <div className="flex flex-row justify-start items-center flex-wrap text-left w-full gap-2.5">
                  <div className="flex flex-row justify-start items-start text-left gap-2.5 w-full md:w-[45%]">
                    <i className="fa-solid fa-location-dot p-[5px_7px] text-[#3D0000] bg-[#DBB579] rounded-full shrink-0" aria-hidden="true"></i>
                    <p className="text-sm md:text-base"><span className="sr-only">Localização: </span>{wine.location}</p>
                  </div>
                  <div className="flex flex-row justify-start items-start text-left gap-2.5 w-full md:w-[45%]">
                    <i className="fa-solid fa-snowflake p-[5px_6px] text-[#3D0000] bg-[#DBB579] rounded-full shrink-0" aria-hidden="true"></i>
                    <p className="text-sm md:text-base"><span className="sr-only">Temperatura sugerida: </span>{wine.temperature}</p>
                  </div>
                  <div className="flex flex-row justify-start items-start text-left gap-2.5 w-full">
                    <i className="fa-solid fa-wine-glass-empty p-[5px_8px] text-[#3D0000] bg-[#DBB579] rounded-full shrink-0" aria-hidden="true"></i>
                    <p className="text-sm md:text-base"><span className="sr-only">Tipo: </span>{wine.type}</p>
                  </div>
                  <div className="flex flex-row justify-start items-start text-left gap-2.5 w-full">
                    <i className="fa-solid fa-wine-bottle p-[5px] text-[#3D0000] bg-[#DBB579] rounded-full shrink-0" aria-hidden="true"></i>
                    <p
                      className="text-sm md:text-base"
                      dangerouslySetInnerHTML={{ __html: `<span class="sr-only">Uva: </span>${wine.grape}` }}
                    />
                  </div>
                  {wine.aging && (
                    <div className="flex flex-row justify-start items-start text-left gap-2.5 w-full">
                      <i className="fa-solid fa-clock p-[5px] text-[#3D0000] bg-[#DBB579] rounded-full shrink-0" aria-hidden="true"></i>
                      <p className="text-sm md:text-base"><span className="sr-only">Envelhecimento: </span>{wine.aging}</p>
                    </div>
                  )}
                  <div className="flex flex-row justify-start items-start text-left gap-2.5 w-full">
                    <i className="fa-solid fa-list-check p-[5px] text-[#3D0000] bg-[#DBB579] rounded-full shrink-0" aria-hidden="true"></i>
                    <p className="text-sm md:text-base"><span className="sr-only">Descrição: </span>{wine.description}</p>
                  </div>
                  <div className="flex flex-row justify-start items-start text-left gap-2.5 w-full">
                    <i className="fa-solid fa-utensils p-[5px] text-[#3D0000] bg-[#DBB579] rounded-full shrink-0" aria-hidden="true"></i>
                    <p className="text-sm md:text-base"><span className="sr-only">Harmonização: </span>{wine.harmonization}</p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
