import Image from "next/image";
import { visits } from "@/data/vinicola";
import { notFound } from "next/navigation";
import { Metadata } from "next";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const visit = visits.find((v) => v.id === parseInt(id));

  if (!visit) {
    return {
      title: "Visita não encontrada",
    };
  }

  return {
    title: `${visit.name} | Vinícola Vale das Colinas`,
    description: visit.description.substring(0, 160),
    openGraph: {
      title: `${visit.name} - Experiência na Vinícola Vale das Colinas`,
      description: `Saiba tudo sobre a ${visit.name} em nossa vinícola em Garanhuns.`,
      images: ["/img/logo.png"],
    },
  };
}

export default async function VisitaDetalhe({ params }: PageProps) {
  const { id } = await params;
  const visit = visits.find((v) => v.id === parseInt(id));

  if (!visit) {
    notFound();
  }

  return (
    <main className="flex flex-col items-center justify-start w-full text-center">
      {/* Hero */}
      <section className="bg-[#3D0000] w-full h-[200px] md:h-[300px] flex flex-col justify-center items-center text-white">
        <div className="flex flex-col justify-center items-center">
          <div className="flex flex-col justify-start items-center w-75">
            <h1 className="uppercase text-[2.2rem] md:text-[3.5rem] leading-[2.2rem] md:leading-[3.2rem] font-bold md:text-nowrap">
              {visit.name}
            </h1>
          </div>
        </div>
      </section>

      {/* Parte 1 */}
      <section className="flex flex-col justify-start items-center w-full p-[20px_20px_100px_20px] gap-[30px] bg-[rgba(219,182,121,0.35)] text-[#3D0000]">
        <div className="relative w-4/5 md:w-[30%] h-[200px]">
          <Image
            src="/img/logo.png"
            alt="Logotipo da Vinícola Vale das Colinas"
            fill
            sizes="(max-width: 768px) 100vw, 30vw"
            className="object-contain"
            priority
          />
        </div>
        <div className="flex flex-col justify-center items-start w-4/5 md:w-1/2 gap-5 font-bold">
          <p
            className="text-justify text-base md:text-[1.1rem] leading-relaxed"
            dangerouslySetInnerHTML={{
              __html: visit.description.replace(/\n/g, "<br>"),
            }}
          />
        </div>
        <a
          href="https://wa.me/5587999334052"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block p-[10px_30px] bg-[#DBB579] text-[#3D0000] no-underline text-[0.9rem] uppercase font-bold rounded-[50px] transition-colors hover:bg-[#c9a55a]"
        >
          Agendar pelo WhatsApp
        </a>
      </section>

      {/* Mapa */}
      <section className="w-full h-[600px]" aria-label="Localização da Vinícola no Google Maps">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3941.3499978649684!2d-36.5260612237742!3d-8.939859591117967!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x70709a086b4b2ef%3A0x705fe47ae8ef9e82!2sVin%C3%ADcola%20Vale%20das%20Colinas!5e0!3m2!1spt-BR!2sbr!4v1761819827049!5m2!1spt-BR!2sbr"
          style={{ border: 0, width: "100%", height: "100%" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Mapa de localização da Vinícola Vale das Colinas"
        ></iframe>
      </section>
    </main>
  );
}

export async function generateStaticParams() {
  return visits.map((visit) => ({
    id: visit.id.toString(),
  }));
}
