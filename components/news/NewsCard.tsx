import Image from "next/image";
import Link from "next/link";
import { News } from "@/lib/services/newsService";

interface NewsCardProps {
  news: News;
}

export default function NewsCard({ news }: NewsCardProps) {
  const formattedDate = new Date(news.date).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="flex flex-col bg-white rounded-lg overflow-hidden shadow-md transition-transform hover:scale-[1.02] h-full">
      <div className="relative h-48 w-full bg-gray-200">
        {news.imageUrl ? (
          <Image
            src={news.imageUrl}
            alt={news.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <i className="fa-solid fa-image text-4xl"></i>
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <span className="text-sm text-gray-500 mb-2">{formattedDate}</span>
        <h3 className="text-xl font-bold text-[#3D0000] mb-3 line-clamp-2">
          {news.title}
        </h3>
        <p className="text-gray-600 line-clamp-3 mb-4 flex-grow">
          {news.summary}
        </p>
        <Link
          href={`/novidades/${news.slug}`}
          className="text-[#DBB579] font-bold hover:underline flex items-center gap-2 mt-auto"
        >
          Ler mais <i className="fa-solid fa-arrow-right text-sm"></i>
        </Link>
      </div>
    </div>
  );
}
