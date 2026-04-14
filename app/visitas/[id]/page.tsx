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
    <main className="flex flex-col items-center justify-start w-full bg-white">
      {/* Hero Section */}
      <section className="relative w-full h-[300px] md:h-[450px] overflow-hidden flex items-center justify-center text-white">
        <Image
          src="/img/photos/vale05-2025-0200.webp"
          alt={visit.name}
          fill
          className="object-cover brightness-50"
          priority
        />
        <div className="relative z-10 text-center px-5">
          <h1 className="text-4xl md:text-6xl font-bold uppercase tracking-wider drop-shadow-lg">
            {visit.name}
          </h1>
          <div className="w-24 h-1 bg-[#DBB579] mx-auto mt-6"></div>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-6xl w-full py-16 px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Info Column */}
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-6">
              <h2 className="text-2xl md:text-3xl font-bold text-[#3D0000] flex items-center gap-3">
                <i className="fa-solid fa-circle-info text-[#DBB579]"></i>
                Sobre a Experiência
              </h2>
              <div 
                className="text-gray-700 text-lg leading-relaxed text-justify space-y-4"
                dangerouslySetInnerHTML={{
                  __html: visit.description.replace(/\n/g, "<br>"),
                }}
              />
            </div>

            {/* Icons Section - Mobile/Inside flow */}
            <div className="p-8 bg-gray-50 rounded-2xl border border-gray-100">
              <h3 className="text-xl font-bold text-[#3D0000] mb-6 uppercase tracking-wide">
                O que está incluso e observações
              </h3>
              <div 
                className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-6 text-2xl text-[#3D0000]/80 highlights-icons"
                dangerouslySetInnerHTML={{ __html: visit.includesHtml }}
              />
              <p className="text-sm text-gray-500 mt-6 italic">
                * Passe o mouse ou clique nos ícones para ver os detalhes.
              </p>
            </div>
          </div>

          {/* Sidebar CTA Column */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="bg-[#3D0000] text-white p-8 rounded-2xl shadow-xl">
                <h3 className="text-xl font-bold mb-4 text-[#DBB579]">Reserve seu momento</h3>
                <p className="text-sm text-gray-300 mb-8">
                  Para garantir sua vaga e melhor atendimento, recomendamos o agendamento prévio via WhatsApp.
                </p>
                <a
                  href="https://wa.me/5587999334052"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full py-4 bg-[#DBB579] text-[#3D0000] text-lg font-bold rounded-xl transition-all hover:scale-[1.02] active:scale-95 shadow-lg"
                >
                  <i className="fa-brands fa-whatsapp text-2xl"></i>
                  AGENDAR AGORA
                </a>
                <p className="text-[10px] text-center text-gray-400 mt-4 uppercase tracking-tighter">
                  Atendimento: Sex-Dom e Feriados
                </p>
              </div>

              {/* Decorative Image */}
              <div className="relative h-[250px] rounded-2xl overflow-hidden shadow-md hidden lg:block">
                <Image
                  src="/img/logo.png"
                  alt="Vinícola Vale das Colinas"
                  fill
                  className="object-contain p-8 bg-gray-50"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Width Map */}
      <section className="w-full mt-8" aria-label="Localização">
        <div className="w-full h-[450px] relative">
          <div className="absolute top-0 left-0 z-10 bg-[#3D0000] text-white py-3 px-8 rounded-br-2xl font-bold shadow-lg">
            Como chegar
          </div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3941.3499978649684!2d-36.5260612237742!3d-8.939859591117967!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x70709a086b4b2ef%3A0x705fe47ae8ef9e82!2sVin%C3%ADcola%20Vale%20das%20Colinas!5e0!3m2!1spt-BR!2sbr!4v1761819827049!5m2!1spt-BR!2sbr"
            style={{ border: 0, width: "100%", height: "100%" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localização"
          ></iframe>
        </div>
      </section>
    </main>
  );
}

export async function generateStaticParams() {
  return visits.map((visit) => ({
    id: visit.id.toString(),
  }));
}
