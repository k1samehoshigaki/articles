export interface Article {
  id: string;
  title: string;
  topic: string;
  publishedAt: string;
}

export type SortField = "date" | "title";
