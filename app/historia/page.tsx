import Image from "next/image";

export default function Historia() {
  return (
    <main className="flex flex-col items-center justify-start w-full text-center">
      {/* Hero */}
      <section className="bg-[#3D0000] w-full h-[200px] md:h-[300px] flex flex-col justify-center items-center text-white">
        <div className="flex flex-col justify-center items-center">
          <div className="flex flex-col justify-start items-start">
            <p className="text-[1.2em] md:text-[1.7em] text-left mb-0">Essa é a nossa</p>
            <h1 className="uppercase text-[3.9em] md:text-[7.9em] leading-[2.8rem] md:leading-[5.8rem] font-bold">
              história
            </h1>
          </div>
        </div>
      </section>

      {/* Parte 1 */}
      <section className="flex flex-col md:flex-row justify-evenly items-center h-auto md:h-[800px] w-full p-0 md:p-[50px_20px] bg-[#3D0000] text-white">
        <Image
          src="/img/photos/vale05-2025-0196.webp"
          alt="Containers verdes"
          width={600}
          height={600}
          className="h-[500px] md:h-[600px] w-full md:w-[600px] object-cover object-bottom"
        />
        <div className="flex flex-col justify-center items-center text-center w-[80%] md:w-[40%] gap-5 py-10 md:py-0">
          <h2 className="text-left text-[2.5em] md:text-[3.5em] text-[#DBB579] font-bold line leading-none">
            Um sonho que germinou no coração do Agreste
          </h2>
          <p className="text-left text-base md:text-[1.2em] md:leading-[1.5rem]">
            Em 2013, um casal de médicos, residentes em Garanhuns, no agreste
            pernambucano, tomava uma decisão aparentemente simples: comprar um
            pequeno terreno na zona rural da cidade. Era apenas um refúgio. Mas
            foi ali, em meio à natureza e ao silêncio, que germinaria um sonho
            transformador.
            <br />
            <br />
            Movidos pela curiosidade, decidiram se inscrever em um curso básico
            de vinhos oferecido por um restaurante local. O que começou como um
            passatempo de fim de semana logo se revelou uma paixão avassaladora.
            Encantados pela complexidade e beleza da vitivinicultura, enxergaram
            naquele novo universo uma possibilidade ousada: transformar o
            terreno recém-adquirido em uma plantação de uvas viníferas.
          </p>
        </div>
      </section>

      <section className="flex flex-col md:flex-row-reverse justify-evenly items-center h-auto md:h-[800px] w-full p-0 md:p-[50px_20px] bg-[rgba(219,182,121,0.35)] text-[#3D0000]">
        <Image
          src="/img/photos/vale05-2025-0192.webp"
          alt="Pesquisa"
          width={600}
          height={600}
          className="h-[500px] md:h-[600px] w-full md:w-[600px] object-cover object-bottom"
        />
        <div className="flex flex-col justify-center items-center text-center w-[80%] md:w-[40%] gap-5 py-10 md:py-0">
          <h2 className="text-right text-[2.5em] md:text-[3.5em] text-[#755e39] font-bold leading-none">
            Pesquisa, coragem e o início de uma jornada
          </h2>
          <p className="text-right text-base md:text-[1.2em] md:leading-[1.5rem]">
            Ainda iniciantes no tema, o casal mergulhou em uma longa jornada de
            estudos. O ponto decisivo veio com uma viagem até Petrolina, sertão
            pernambucano, para entender melhor a viabilidade técnica de se
            cultivar uvas — a Chapada da Borborema.
            <br />
            <br />
            Lá, conheceram a EMBRAPA Semiárido e visitaram vinícolas locais ao
            lado de pesquisadores da instituição. Ao final daquele dia, voltaram
            para casa com mais do que respostas: carregavam convicção. Sabiam
            que estavam diante de algo que poderia transformar não apenas sua
            história, mas a de toda a região de Garanhuns.
          </p>
        </div>
      </section>

      <section className="flex flex-col md:flex-row justify-evenly items-center h-auto md:h-auto w-full p-0 md:p-[50px_20px] bg-[#3D0000] text-white">
        <Image
          src="/img/photos/vale05-2025-0193.webp"
          alt="Plantação"
          width={600}
          height={600}
          className="h-[500px] md:h-[600px] w-full md:w-[45%] object-cover object-bottom"
        />
        <Image
          src="/img/photos/vale05-2025-0213.webp"
          alt="Plantação 2"
          width={600}
          height={600}
          className="h-[500px] md:h-[600px] w-full md:w-[45%] object-cover object-bottom"
        />
      </section>

      {/* Parte 2 */}
      <section className="flex flex-col md:flex-row-reverse justify-evenly items-center h-auto md:h-[800px] w-full p-0 md:p-[50px_20px] bg-[rgba(219,182,121,0.35)] text-[#3D0000]">
        <Image
          src="/img/photos/vale05-2025-0221.webp"
          alt="Novo Terroir"
          width={600}
          height={600}
          className="h-[500px] md:h-[600px] w-full md:w-[600px] object-cover object-bottom"
        />
        <div className="flex flex-col justify-center items-center text-center w-[80%] md:w-[40%] gap-5 py-10 md:py-0">
          <h2 className="text-right text-[2.5em] md:text-[3.5em] text-[#755e39] font-bold leading-none">
            Um novo terroir para o agreste pernambucano
          </h2>
          <p className="text-right text-base md:text-[1.2em] md:leading-[1.5rem]">
            Garanhuns, com seu clima ameno e beleza natural, já era conhecida
            por atrair turistas de todo o Brasil. Mas nunca havia se arriscado
            no cultivo de uvas viníferas. A ideia parecia ousada demais. Mesmo
            assim, todas as condições jogavam a favor — inclusive o nascimento de
            um projeto de pesquisa liderado pela EMBRAPA, UFAPE e o IPA, com foco
            exatamente na adaptação da viticultura à microrregião de Garanhuns.
            <br />
            <br />
            O casal acompanhou o projeto de perto, desde a primeira muda até os
            estudos finais. Os resultados serviram de base para a implantação do
            primeiro projeto vitivinícola do agreste pernambucano — e de todo o
            planalto da Borborema.
          </p>
        </div>
      </section>

      <section className="flex flex-col md:flex-row justify-evenly items-center h-auto md:h-[800px] w-full p-0 md:p-[50px_20px] bg-[#3D0000] text-white">
        <Image
          src="/img/photos/vale05-2025-0191.webp"
          alt="Primeira Safra"
          width={600}
          height={600}
          className="h-[500px] md:h-[600px] w-full md:w-[600px] object-cover object-bottom"
        />
        <div className="flex flex-col justify-center items-center text-center w-[80%] md:w-[40%] gap-5 py-10 md:py-0">
          <h2 className="text-left text-[2.5em] md:text-[3.5em] text-[#DBB579] font-bold leading-none">
            Do primeiro plantio à primeira safra
          </h2>
          <p className="text-left text-base md:text-[1.2em] md:leading-[1.5rem]">
            O primeiro plantio foi feito em agosto de 2018, com 3,5 hectares
            cultivando variedades como Cabernet Sauvignon, Malbec e Muscat Petit
            Grain. Dois anos depois, em novembro de 2020, a Vinícola Vale das
            Colinas abriu suas portas para o enoturismo.
            <br />
            <br />
            Desde o início, adotamos o conceito de vinícola boutique: produção
            em pequena escala, colheita manual e um compromisso inegociável com
            a qualidade de cada garrafa.
          </p>
        </div>
      </section>

      <section className="flex flex-col md:flex-row justify-evenly items-center h-auto md:h-auto w-full p-0 md:p-[50px_20px] bg-[rgba(219,182,121,0.35)] text-[#3D0000]">
        <Image
          src="/img/photos/vale05-2025-0195.webp"
          alt="Vinhos"
          width={600}
          height={600}
          className="h-[500px] md:h-[600px] w-full md:w-[45%] object-cover object-bottom"
        />
        <Image
          src="/img/photos/vale05-2025-0197.webp"
          alt="Vinhos 2"
          width={600}
          height={600}
          className="h-[500px] md:h-[600px] w-full md:w-[45%] object-cover object-bottom"
        />
      </section>

      {/* Parte 3 */}
      <section className="flex flex-col md:flex-row justify-evenly items-center h-auto md:h-[800px] w-full p-0 md:p-[50px_20px] bg-[#3D0000] text-white">
        <Image
          src="/img/photos/vale05-2025-0208.webp"
          alt="Compromisso"
          width={600}
          height={600}
          className="h-[500px] md:h-[600px] w-full md:w-[600px] object-cover object-bottom"
        />
        <div className="flex flex-col justify-center items-center text-center w-[80%] md:w-[40%] gap-5 py-10 md:py-0">
          <h2 className="text-left text-[2.5em] md:text-[3.5em] text-[#DBB579] font-bold leading-none">
            Compromisso com a ciência, a terra e as pessoas
          </h2>
          <p className="text-left text-base md:text-[1.2em] md:leading-[1.5rem]">
            Nosso propósito sempre foi maior do que produzir vinhos. Acreditamos
            na ciência, na sustentabilidade e no poder da educação. Hoje, somos
            parceiros da UFAPE e do Ministério da Agricultura, oferecendo
            estágios e residências agronômicas, além de estimular pesquisas e
            defesas de teses na área.
            <br />
            <br />
            Atualmente, já são 15 hectares plantados, e todo o processo de
            vinificação é realizado em nossa própria cantina. Destinamos 20% da
            área total à preservação ambiental, com o plantio de mais de 3 mil
            árvores nativas. Adotamos práticas sustentáveis como adubação
            orgânica, compostagem, reutilização de água e biodigestores.
          </p>
        </div>
      </section>

      <section className="flex flex-col md:flex-row-reverse justify-evenly items-center h-auto md:h-[800px] w-full p-0 md:p-[50px_20px] bg-[rgba(219,182,121,0.35)] text-[#3D0000]">
        <Image
          src="/img/photos/vale05-2025-0227.webp"
          alt="Futuro"
          width={600}
          height={600}
          className="h-[500px] md:h-[600px] w-full md:w-[600px] object-cover object-bottom"
        />
        <div className="flex flex-col justify-center items-center text-center w-[80%] md:w-[40%] gap-5 py-10 md:py-0">
          <h2 className="text-right text-[2.5em] md:text-[3.5em] text-[#755e39] font-bold leading-none">
            O futuro está sendo servido em taças
          </h2>
          <p className="text-right text-base md:text-[1.2em] md:leading-[1.5rem]">
            O Vale das Colinas é, hoje, um terroir consolidado. Um símbolo de
            inovação, pioneirismo e respeito à terra. Geramos empregos,
            fomentamos o turismo e cultivamos experiências.
            <br />
            <br />
            E quanto ao futuro? Brindemos a ele — com bons vinhos e boas
            histórias para contar.
          </p>
        </div>
      </section>

      <section className="bg-[#3D0000] p-[50px_20px] w-full">
        <div className="flex flex-row justify-center items-center flex-wrap gap-5 w-[90%] mx-auto">
          {[
            "vale05-2025-0220.webp",
            "vale05-2025-0203.webp",
            "vale05-2025-0208.webp", // changed from 0209 as it was not in list
            "vale05-2025-0210.webp",
            "vale05-2025-0229.webp",
            "vale05-2025-0231.webp",
          ].map((img) => (
            <Image
              key={img}
              src={`/img/photos/${img}`}
              alt="Galeria"
              width={400}
              height={500}
              className="h-[400px] md:h-[500px] w-[90%] md:w-[30%] object-cover object-bottom"
            />
          ))}
        </div>
      </section>
    </main>
  );
}
