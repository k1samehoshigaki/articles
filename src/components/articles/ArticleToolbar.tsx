import { ArrowDownAZ, CalendarArrowDown, Search } from "lucide-react";

import type { SortField } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ArticleToolbarProps {
  topics: string[];
  sortField: SortField;
  topicFilter: string;
  searchQuery: string;
  onSortChange: (field: SortField) => void;
  onTopicChange: (topic: string) => void;
  onSearchChange: (query: string) => void;
}

function ArticleToolbar({
  topics,
  sortField,
  topicFilter,
  searchQuery,
  onSortChange,
  onTopicChange,
  onSearchChange,
}: ArticleToolbarProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="relative">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search articles..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-sm font-medium text-muted-foreground mr-1">
            Topic:
          </span>
          <Button
            variant={topicFilter === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => onTopicChange("all")}
          >
            All
          </Button>
          {topics.map((topic) => (
            <Button
              key={topic}
              variant={topicFilter === topic ? "default" : "outline"}
              size="sm"
              onClick={() => onTopicChange(topic)}
              className="capitalize"
            >
              {topic}
            </Button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-sm font-medium text-muted-foreground mr-1">
            Sort:
          </span>
          <Button
            variant={sortField === "date" ? "default" : "outline"}
            size="sm"
            onClick={() => onSortChange("date")}
          >
            <CalendarArrowDown />
            Date
          </Button>
          <Button
            variant={sortField === "title" ? "default" : "outline"}
            size="sm"
            onClick={() => onSortChange("title")}
          >
            <ArrowDownAZ />
            Title
          </Button>
        </div>
      </div>
    </div>
  );
}

export { ArticleToolbar };
