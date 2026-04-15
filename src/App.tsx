import { articles } from "@/data/articles";
import { useArticles } from "@/hooks/useArticles";
import { ArticleList } from "@/components/articles/ArticleList";
import { ArticleToolbar } from "@/components/articles/ArticleToolbar";

function App() {
  const {
    filteredArticles,
    topics,
    sortField,
    topicFilter,
    searchQuery,
    setSortField,
    setTopicFilter,
    setSearchQuery,
  } = useArticles(articles);

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-10">
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-foreground">
        Articles
      </h1>

      <ArticleToolbar
        topics={topics}
        sortField={sortField}
        topicFilter={topicFilter}
        searchQuery={searchQuery}
        onSortChange={setSortField}
        onTopicChange={setTopicFilter}
        onSearchChange={setSearchQuery}
      />

      <div className="mt-6">
        <ArticleList articles={filteredArticles} />
      </div>
    </div>
  );
}

export default App;
