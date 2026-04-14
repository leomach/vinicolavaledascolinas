"use client";

import { useEffect, useState } from "react";
import { News, newsService } from "@/lib/services/newsService";
import NewsCard from "@/components/news/NewsCard";

export default function NewsPage() {
  const [news, setNews] = useState<News[]>([]);

  useEffect(() => {
    Promise.resolve().then(() => {
      setNews(newsService.getNews());
    });
  }, []);

  return (
    <main className="flex flex-col items-center bg-gray-50 min-h-screen">
      <section className="w-full bg-[#3D0000] py-20 px-5 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-bold uppercase mb-4">Novidades</h1>
        <p className="text-[#DBB579] text-lg max-w-2xl mx-auto">
          Acompanhe os eventos, lançamentos e tudo o que acontece na Vinícola Vale das Colinas.
        </p>
      </section>

      <section className="max-w-6xl w-full py-16 px-5">
        {news.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-xl">Ainda não temos novidades publicadas. Volte em breve!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.map((item) => (
              <NewsCard key={item.id} news={item} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
