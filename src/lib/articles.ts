export interface ArticleContent {
  type: "h2" | "h3" | "p" | "ul" | "ol" | "table" | "chart" | "image" | "blockquote" | "callout";
  text?: string;
  items?: string[];
  headers?: string[];
  rows?: string[][];
  chartType?: "bar" | "line" | "donut" | "comparison";
  chartTitle?: string;
  chartData?: { label: string; value: number; color?: string }[];
  chartUnit?: string;
  imageSrc?: string;
  imageAlt?: string;
  imageCaption?: string;
  variant?: "info" | "warning" | "success";
}

export interface Article {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  publishedAt: string;
  keywords: string[];
  heroImage: string;
  heroAlt: string;
  content: ArticleContent[];
}

import { batch1 } from "@/lib/articles-data/batch1";
import { batch2 } from "@/lib/articles-data/batch2";
import { batch3 } from "@/lib/articles-data/batch3";
import { batch4 } from "@/lib/articles-data/batch4";
import { batch5 } from "@/lib/articles-data/batch5";
import { batch6 } from "@/lib/articles-data/batch6";
import { batch7 } from "@/lib/articles-data/batch7";
import { batch8 } from "@/lib/articles-data/batch8";
import { batch9 } from "@/lib/articles-data/batch9";
import { batch10 } from "@/lib/articles-data/batch10";
import { batch11 } from "@/lib/articles-data/batch11";
import { batch12 } from "@/lib/articles-data/batch12";

export const articles: Article[] = [...batch1, ...batch2, ...batch3, ...batch4, ...batch5, ...batch6, ...batch7, ...batch8, ...batch9, ...batch10, ...batch11, ...batch12];

export function getArticleSlugs(): string[] {
  return articles.map((a) => a.slug);
}

export function getArticlesByCategory(category: string): Article[] {
  return articles.filter((a) => a.category === category);
}

export function getCategories(): string[] {
  const categories = new Set(articles.map((a) => a.category));
  return Array.from(categories);
}
