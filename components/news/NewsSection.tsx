"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { News, newsService } from "@/lib/services/newsService";
import NewsCard from "./NewsCard";

export default function NewsSection() {
  const [latestNews, setLatestNews] = useState<News[]>([]);

  useEffect(() => {
    Promise.resolve().then(() => {
      const allNews = newsService.getNews();
      setLatestNews(allNews.slice(0, 3));
    });
  }, []);

  if (latestNews.length === 0) return null;

  return (
    <section className="w-full py-16 px-5 bg-white flex flex-col items-center">
      <div className="max-w-6xl w-full">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#3D0000]">
              Últimas Novidades
            </h2>
            <div className="w-20 h-1 bg-[#DBB579] mt-4"></div>
          </div>
          <Link
            href="/novidades"
            className="hidden md:flex items-center gap-2 text-[#3D0000] font-bold hover:text-[#DBB579] transition-colors"
          >
            Ver todas <i className="fa-solid fa-arrow-right text-sm"></i>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {latestNews.map((news) => (
            <NewsCard key={news.id} news={news} />
          ))}
        </div>

        <div className="mt-10 flex md:hidden justify-center">
          <Link
            href="/novidades"
            className="flex items-center gap-2 text-[#3D0000] font-bold hover:text-[#DBB579] transition-colors"
          >
            Ver todas <i className="fa-solid fa-arrow-right text-sm"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}
