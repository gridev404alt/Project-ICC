import { useMemo, useState } from "react";
import { Link } from "@inertiajs/react";
import { ArrowRight, RotateCcw } from "lucide-react";
import AppLayout from "@Layouts/AppLayout";
import PageHero from "@Components/Shared/PageHero";
import SearchFilter from "@Components/Shared/SearchFilter";
import SelectFilter from "@Components/Shared/SelectFilter";
import { Button } from "@Components/ui/button";
import { Card, CardDescription, CardTitle } from "@Components/ui/card";
import { Badge } from "@Components/ui/badge";
import { Separator } from "@Components/ui/separator";
import { Articles } from "@Constants/Articles";
import { useTranslation } from "../i18n";

export default function Blog() {
  const [feature, ...rest] = Articles;
  const { t } = useTranslation("Blog");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categoryOptions = useMemo(
    () => [...new Set(Articles.map((article) => article.tag))],
    [],
  );

  const isFiltering = search.trim() !== "" || selectedCategory !== "all";

  const filteredArticles = useMemo(() => {
    const query = search.trim().toLowerCase();

    return Articles.filter((article) => {
      const matchesCategory =
        selectedCategory === "all" || article.tag === selectedCategory;
      const matchesSearch =
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.tag.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory]);

  const handleReset = () => {
    setSearch("");
    setSelectedCategory("all");
  };

  const displayedGridArticles = isFiltering ? filteredArticles : rest;

  return (
    <AppLayout
      title={t("meta.title")}
      description={t("meta.description")}
      keywords={t("meta.keywords")}
    >
      <PageHero
        page={t("hero.page")}
        title={t("hero.title")}
        description={t("hero.description")}
      />

      <section className="mx-auto max-w-7xl px-6 pt-0 pb-12">
        <div className="mb-6 grid grid-cols-1 gap-5 md:grid-cols-4 lg:grid-cols-6">
          <SearchFilter
            value={search}
            onChange={setSearch}
            placeholder={t("filter.search")}
            className="md:col-span-2"
          />
          <SelectFilter
            value={selectedCategory}
            onChange={setSelectedCategory}
            options={categoryOptions}
            placeholder={t("filter.select")}
            allLabel={t("filter.all")}
            className="md:col-span-1 md:col-start-4 lg:col-start-6"
          />
        </div>

        {!isFiltering && (
          <article className="grid items-stretch gap-0 overflow-hidden rounded-3xl border border-border md:grid-cols-2">
            <div className="bg-primary p-10 text-primary-foreground">
              <Badge className="rounded-full border-0 bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-widest text-secondary-foreground shadow-xs">
                Featured - {feature.tag}
              </Badge>

              <CardTitle className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">
                {feature.title}
              </CardTitle>

              <CardDescription className="mt-4 text-sm leading-relaxed text-primary-foreground/90 md:text-base">
                {feature.excerpt}
              </CardDescription>

              <p className="mt-8 text-xs font-medium text-primary-foreground/80">
                {feature.date} - {feature.read} read
              </p>
            </div>
            <div className="flex items-center justify-center bg-secondary p-10 text-secondary-foreground">
              <Link
                href={`/blog/${feature.slug}`}
                className="group inline-flex items-center gap-2 rounded-full border border-primary px-6 py-3 text-sm font-medium text-primary transition hover:bg-primary hover:text-primary-foreground"
              >
                <span>{t("link_read")}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1" />
              </Link>
            </div>
          </article>
        )}

        {/* Article Grid */}
        {displayedGridArticles.length > 0 ? (
          <div className={!isFiltering ? "mt-8 grid gap-6 md:grid-cols-2" : "grid gap-6 md:grid-cols-2"}>
            {displayedGridArticles.map((article) => (
              <Card
                key={article.title}
                className="group flex flex-col justify-between rounded-3xl border border-border bg-card p-6 shadow-xs ring-0 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl sm:p-8"
              >
                <div>
                  <Badge
                    variant="outline"
                    className="rounded-full border-primary/20 bg-primary/10 text-xs font-semibold uppercase tracking-wider text-primary"
                  >
                    {article.tag}
                  </Badge>

                  <CardTitle className="mt-4 text-xl font-semibold leading-snug text-card-foreground transition-colors group-hover:text-primary">
                    {article.title}
                  </CardTitle>

                  <CardDescription className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {article.excerpt}
                  </CardDescription>
                </div>

                <div className="mt-6 flex flex-col gap-4">
                  <Separator />
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>
                      {article.date} • {article.read} read
                    </span>
                    <Link
                      href={`/blog/${article.slug}`}
                      className="flex items-center gap-1.5 font-medium text-primary transition-colors hover:text-primary/80"
                    >
                      <span>{t("link_read")}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="rounded-3xl border border-dashed border-border bg-card p-8 text-center shadow-xs ring-0">
            <p className="text-sm text-muted-foreground">{t("filter.empty")}</p>
            <div className="mt-4 flex justify-center">
              <Button
                variant="outline"
                size="icon-lg"
                onClick={handleReset}
                aria-label={t("filter.reset")}
                title={t("filter.reset")}
                className="rounded-full"
              >
                <RotateCcw className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        )}
      </section>
    </AppLayout>
  );
}
