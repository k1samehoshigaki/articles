import { format } from "date-fns";
import { Calendar } from "lucide-react";

import type { Article } from "@/types";
import { Badge } from "@/components/ui/badge";

interface ArticleCardProps {
  article: Article;
}

function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="flex flex-col gap-2 rounded-xl border border-border bg-card p-5 transition-colors hover:bg-accent/50">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-base font-semibold leading-snug text-card-foreground">
          {article.title}
        </h2>
        <Badge variant="secondary" className="shrink-0 capitalize">
          {article.topic}
        </Badge>
      </div>
      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <Calendar className="size-3.5" />
        <time dateTime={article.publishedAt}>
          {format(new Date(article.publishedAt), "MMM d, yyyy")}
        </time>
      </div>
    </article>
  );
}

export { ArticleCard };
