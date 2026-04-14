import { Block } from "@blocknote/core";

export interface News {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: Block[]; 
  imageUrl: string; // Base64 or placeholder URL
  date: string; // ISO string
  author: string;
}

const STORAGE_KEY = "vinicola_valedascolinas_news";

export const newsService = {
  getNews: (): News[] => {
    if (typeof window === "undefined") return [];
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    try {
      return JSON.parse(stored).sort((a: News, b: News) => 
        new Date(b.date).getTime() - new Date(a.date).getTime()
      );
    } catch (e) {
      console.error("Error parsing news from localStorage", e);
      return [];
    }
  },

  getNewsBySlug: (slug: string): News | undefined => {
    const news = newsService.getNews();
    return news.find(n => n.slug === slug);
  },

  getNewsById: (id: string): News | undefined => {
    const news = newsService.getNews();
    return news.find(n => n.id === id);
  },

  saveNews: (newsItem: News): void => {
    if (typeof window === "undefined") return;
    const news = newsService.getNews();
    const index = news.findIndex(n => n.id === newsItem.id);
    
    if (index >= 0) {
      news[index] = newsItem;
    } else {
      news.push(newsItem);
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(news));
  },

  deleteNews: (id: string): void => {
    if (typeof window === "undefined") return;
    const news = newsService.getNews();
    const filtered = news.filter(n => n.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  },

  createSlug: (title: string): string => {
    return title
      .toLowerCase()
      .trim()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
};
