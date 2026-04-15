import { useMemo, useState } from "react";
import type { Article, SortField } from "@/types";

const ALL_TOPICS = "all" as const;

type TopicFilter = string | typeof ALL_TOPICS;

interface UseArticlesReturn {
  filteredArticles: Article[];
  topics: string[];
  sortField: SortField;
  topicFilter: TopicFilter;
  searchQuery: string;
  setSortField: (field: SortField) => void;
  setTopicFilter: (topic: TopicFilter) => void;
  setSearchQuery: (query: string) => void;
}

const comparators: Record<SortField, (a: Article, b: Article) => number> = {
  date: (a, b) =>
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  title: (a, b) => a.title.localeCompare(b.title),
};

export function useArticles(articles: Article[]): UseArticlesReturn {
  const [sortField, setSortField] = useState<SortField>("date");
  const [topicFilter, setTopicFilter] = useState<TopicFilter>(ALL_TOPICS);
  const [searchQuery, setSearchQuery] = useState("");

  const topics = useMemo(
    () => [...new Set(articles.map((a) => a.topic))].sort(),
    [articles],
  );

  const filteredArticles = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    return articles
      .filter((article) => {
        if (topicFilter !== ALL_TOPICS && article.topic !== topicFilter) {
          return false;
        }
        if (query && !article.title.toLowerCase().includes(query)) {
          return false;
        }
        return true;
      })
      .sort(comparators[sortField]);
  }, [articles, sortField, topicFilter, searchQuery]);

  return {
    filteredArticles,
    topics,
    sortField,
    topicFilter,
    searchQuery,
    setSortField,
    setTopicFilter,
    setSearchQuery,
  };
}
