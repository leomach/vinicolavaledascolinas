import Image from "next/image";
import Link from "next/link";

import NewsSection from "@/components/news/NewsSection";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-start w-full">
      {/* Hero */}
      <section className="relative w-full h-[600px] md:h-[900px] overflow-hidden flex justify-center items-center text-center text-white bg-black">
        <Image
          src="/img/photos/vale05-2025-0200.webp"
          alt="Paisagem deslumbrante da Vinícola Vale das Colinas em Garanhuns"
          fill
          sizes="100vw"
          quality={85}
          className="opacity-20 object-cover object-center"
          priority
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <p className="text-[1.2em] md:text-[1.5em] text-left drop-shadow-[2px_2px_4px_rgba(0,0,0,0.5)]">
            Seja bem-vindo ao
          </p>
          <h1 className="text-[3.9em] md:text-[7em] font-bold uppercase leading-[3.8rem] md:leading-[5.8rem] text-nowrap">
            Vale das
            <br className="md:hidden" />
            <span className="block text-[1.1em]">Colinas</span>
          </h1>
          <p className="sr-only">Vinícola Vale das Colinas - O melhor do enoturismo no Agreste Pernambucano</p>
        </div>
      </section>

      {/* Nosso Funcionamento */}
      <section className="bg-[#3D0000] text-white flex flex-col md:flex-row justify-evenly items-center md:items-end h-auto md:h-[700px] pb-5 md:pb-0 w-full">
        <div className="relative h-[400px] md:h-[90%] w-full md:w-[30%]">
          <Image
            src="/img/photos/vale05-2025-0225.webp"
            alt="Interior acolhedor da Vinícola Vale das Colinas"
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            quality={80}
            className="object-cover object-bottom md:object-center"
          />
        </div>
        <div className="w-full md:w-[35%] h-full p-5 md:p-5 flex flex-col justify-center items-start">
          <h2 className="text-[2em] md:text-[2.5em] mb-4 md:mb-5 text-[#DBB579] font-bold">
            Nosso Funcionamento
          </h2>
          <div className="text-base">
            <p>
              Atendemos em instalações provisórias até o início do próximo ano —
              agradecemos pela compreensão enquanto finalizamos nossos espaços
              de eventos e restaurante.
            </p>
            <br />
            <strong>Horários regulares:</strong>
            <ul className="list-disc ml-[30px] mt-2">
              <li>Sextas: 12h às 18h</li>
              <li>Sábados e domingos: 10h às 18h</li>
            </ul>
            <br />
            <strong>Horários especiais:</strong>
            <ul className="list-disc ml-[30px] mt-2">
              <li>
                Janeiro, Julho, Novembro e Dezembro: também abrimos nas quintas.
              </li>
              <li>Festivais e Natal (15 a 31/12): abrimos todos os dias.</li>
              <li>Feriados: consulte nosso Instagram.</li>
            </ul>
            <br />
            <strong>
              Para garantir sua visita em datas concorridas, agende e pague com
              antecedência.
            </strong>
          </div>
          <Link
            href="/visitas"
            className="mt-5 no-underline text-[#3D0000] bg-[#DBB579] py-2.5 px-5 rounded-[10px] font-bold hover:opacity-90 transition-opacity"
          >
            Conhecer as Visitas
          </Link>
        </div>
      </section>

      {/* Feedbacks */}
      <section className="bg-[rgba(219,182,121,0.35)] flex flex-col md:flex-row justify-evenly items-center text-[#3D0000] h-auto md:h-[700px] py-[50px] md:py-0 px-5 gap-[30px] md:gap-0 w-full">
        <h2 className="sr-only">Depoimentos de Nossos Visitantes</h2>
        <article className="w-full md:w-1/4 flex flex-col justify-center items-center gap-[30px]">
          <div className="flex flex-col justify-start items-start gap-5">
            <p>
              Malbec da Vinícola Vale das colinas, é a primeira safra de vinhos
              da vinícola e já se revelou um vinho Nobre, de acordo com os
              padrões da indústria vinícola. Certamente inspirado pela potência
              da cultura e das belezas do Agreste Pernambucano. Por enquanto é
              uma raridade: vendido apenas uma garrafa por pessoa que visita a
              belíssima vinícola. Ansioso para provar futuramente o resultado
              das primeiras garrafas que ja estão envelhecendo em barris de
              Carvalho.
            </p>
            <span className="font-bold">Marcos, pelo instagram</span>
          </div>
          <div className="flex flex-col justify-start items-start gap-5">
            <p>
              Vivemos uma experiência incrível neste pedaço de paz e
              tranquilidade
            </p>
            <span className="font-bold">Deise, pelo instagram</span>
          </div>
        </article>
        <article className="w-full md:w-1/4 flex flex-col justify-center items-center gap-[30px]">
          <div className="flex flex-col justify-start items-start gap-5">
            <p>
              Desde janeiro, quando fiz a visita guiada, fiquei muito bem
              impressionado com a estrutura e principalmente com o propósito do
              Vale das Colinas (além, é claro do vinho de excelente qualidade).​​
            </p>
            <span className="font-bold">Cláudio, pelo instagram</span>
          </div>
          <div className="flex flex-col justify-start items-start gap-5">
            <p>
              Congratulo-me com os empreendedores que enxergaram ao longe, e
              tiveram a criatividade e ousadia para lá chegar, sendo hoje um
              case de sucesso. Deus quer, o homem sonha , a obra nasce.
            </p>
            <span className="font-bold">Marco, pelo instagram</span>
          </div>
        </article>
        <article className="w-full md:w-1/4 flex flex-col justify-center items-center gap-[30px]">
          <div className="flex flex-col justify-start items-start gap-5">
            <p>
              Um aspecto a se destacar é a relação da música no processo de
              produção, desde o vinhedo até os barris. Principalmente o que está
              escrito na placa &quot;Aqui o frevo e o baião enriquecem o nosso
              terroir&quot;.
            </p>
            <span className="font-bold">Renata, pelo instagram</span>
          </div>
          <div className="flex flex-col justify-start items-start gap-5">
            <p>
              O Vale das Colinas é um lugar encantador, um paraíso onde nos
              conectamos com a natureza. Eu e minha família ficamos encantados,
              desfrutamos do piquenique, degustação de vinhos produzidos na
              vinícola. Foi um dia maravilhoso.&quot;
            </p>
            <span className="font-bold">Hernisandra, pelo instagram</span>
          </div>
        </article>
      </section>

      {/* Novidades */}
      <NewsSection />

      {/* Nossos Rótulos */}
      <section className="bg-[#3D0000] flex flex-col md:flex-row justify-start items-center text-[#DBB579] h-auto md:h-[800px] gap-[30px] md:gap-10 w-full">
        <div className="relative h-[700px] md:h-full w-full md:w-1/2">
          <Image
            src="/img/photos/vale05-2025-0180.webp"
            alt="Seleção de vinhos premiados da Vinícola Vale das Colinas"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            quality={85}
            className="object-cover object-bottom"
          />
        </div>
        <div className="w-full md:w-[30%] flex flex-col justify-center items-start gap-[30px] p-[20px_30px] md:p-5">
          <h2 className="text-[4em] md:text-[5.5em] uppercase leading-[4rem] md:leading-[5rem] text-[#DBB579] font-bold">
            Nossos
            <br />
            Rótulos
          </h2>
          <ul className="flex flex-col gap-2.5 list-none">
            <li className="ml-[30px]">Cabana do Vale Gran Reserva</li>
            <li className="ml-[30px]">Cabana do Vale</li>
            <li className="ml-[30px]">Dona Elisa</li>
            <li className="ml-[30px]">Dona Cecília</li>
            <li className="ml-[30px]">Ciranda</li>
            <li className="ml-[30px]">Claiô</li>
          </ul>
          <p>
            Em breve estaremos disponibilizando a venda on-line de todos os
            nossos vinhos. Você pode conhece-los clicando no botão abaixo.
          </p>
          <Link
            href="/vinhos"
            className="no-underline text-[#3D0000] bg-[#DBB579] py-2.5 px-5 rounded-[10px] font-bold hover:opacity-90 transition-opacity mb-5 md:mb-0"
          >
            Ver catálogo completo
          </Link>
        </div>
      </section>
    </main>
  );
}
