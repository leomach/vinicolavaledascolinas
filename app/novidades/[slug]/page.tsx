"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { News, newsService } from "@/lib/services/newsService";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";

// Load BlockNoteViewer only on client-side
const BlockNoteViewer = dynamic(
  () => import("@/components/news/BlockNoteViewer"),
  { ssr: false }
);

export default function NewsDetailPage() {
  const { slug } = useParams();
  const [news, setNews] = useState<News | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (slug) {
      Promise.resolve().then(() => {
        const item = newsService.getNewsBySlug(slug as string);
        if (item) {
          setNews(item);
        } else {
          router.push("/novidades");
        }
        setLoading(false);
      });
    }
  }, [slug, router]);

  if (loading) return <div className="p-20 text-center">Carregando...</div>;
  if (!news) return null;

  const formattedDate = new Date(news.date).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <main className="bg-white min-h-screen">
      <div className="relative w-full h-[300px] md:h-[500px]">
        {news.imageUrl ? (
          <Image
            src={news.imageUrl}
            alt={news.title}
            fill
            className="object-cover"
            priority
          />
        ) : (
          <div className="w-full h-full bg-[#3D0000] flex items-center justify-center">
             <Image src="/img/logo.png" alt="Logo" width={200} height={200} className="opacity-20" />
          </div>
        )}
        <div className="absolute inset-0 bg-black/40 flex items-end">
          <div className="max-w-4xl mx-auto w-full px-5 pb-12">
            <Link href="/novidades" className="text-[#DBB579] font-bold mb-4 flex items-center gap-2 hover:underline">
              <i className="fa-solid fa-arrow-left"></i> Voltar para Novidades
            </Link>
            <h1 className="text-3xl md:text-5xl font-bold text-white uppercase">{news.title}</h1>
            <p className="text-gray-200 mt-4 font-medium">{formattedDate}</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-5 py-16">
        <div className="prose prose-lg max-w-none">
          {news.content && news.content.length > 0 ? (
            <BlockNoteViewer initialContent={news.content} />
          ) : (
            <p>{news.summary}</p>
          )}
        </div>
        
        <div className="mt-20 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-gray-500 italic">
            Publicado por {news.author}
          </div>
          <div className="flex gap-4">
            <span className="font-bold text-[#3D0000]">Compartilhar:</span>
            <div className="flex gap-4 text-xl text-[#DBB579]">
              <i className="fa-brands fa-instagram cursor-pointer hover:text-[#3D0000] transition-colors"></i>
              <i className="fa-brands fa-whatsapp cursor-pointer hover:text-[#3D0000] transition-colors"></i>
              <i className="fa-brands fa-facebook cursor-pointer hover:text-[#3D0000] transition-colors"></i>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
