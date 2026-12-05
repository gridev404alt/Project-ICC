import { useMemo, useState } from "react";
import { Droplets, Mountain, RotateCcw, Star } from "lucide-react";
import AppLayout from "@Layouts/AppLayout";
import PageHero from "@Components/Shared/PageHero";
import SearchFilter from "@Components/Shared/SearchFilter";
import SelectFilter from "@Components/Shared/SelectFilter";
import { Button } from "@Components/ui/button";
import { Card, CardContent, CardDescription, CardTitle } from "@Components/ui/card";
import { Badge } from "@Components/ui/badge";
import { Separator } from "@Components/ui/separator";
import { Beans } from "@Constants/Beans";
import { useTranslation } from "../i18n";

export default function Catalog() {
  const { t } = useTranslation("Catalog");
  const [search, setSearch] = useState("");
  const [selectedCity, setSelectedCity] = useState("all");

  const cityOptions = useMemo(
    () => [...new Set(Beans.map((bean) => bean.origin))],
    [],
  );

  const filteredBeans = useMemo(() => {
    const query = search.trim().toLowerCase();

    return Beans.filter((bean) => {
      const matchesCity = selectedCity === "all" || bean.origin === selectedCity;
      const matchesSearch =
        !query ||
        bean.name.toLowerCase().includes(query) ||
        bean.origin.toLowerCase().includes(query) ||
        bean.notes.toLowerCase().includes(query) ||
        bean.process.toLowerCase().includes(query);

      return matchesCity && matchesSearch;
    });
  }, [search, selectedCity]);

  const handleReset = () => {
    setSearch("");
    setSelectedCity("all");
  };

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
            value={selectedCity}
            onChange={setSelectedCity}
            options={cityOptions}
            placeholder={t("filter.select")}
            allLabel={t("filter.all")}
            className="md:col-span-1 md:col-start-4 lg:col-start-6"
          />
        </div>

        {filteredBeans.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredBeans.map((bean) => (
              <Card
                key={bean.name}
                className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card p-0 shadow-xs ring-0 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl"
              >
                {/* Card Header with Secondary Forest Green background */}
                <div className="bg-secondary p-6 text-secondary-foreground">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                        {bean.origin}
                      </p>
                      <CardTitle className="mt-1 text-2xl font-semibold text-secondary-foreground">
                        {bean.name}
                      </CardTitle>
                    </div>
                    <Badge
                      variant="default"
                      className="flex items-center gap-1 rounded-full px-3 py-1 text-sm font-semibold shadow-xs"
                    >
                      <Star className="h-3.5 w-3.5 fill-current" />
                      <span>{bean.score}</span>
                    </Badge>
                  </div>
                </div>

                {/* Card Body */}
                <CardContent className="flex flex-1 flex-col gap-4 p-6">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      Tasting notes
                    </span>
                    <CardDescription className="mt-1 text-sm leading-relaxed text-foreground/85">
                      {bean.notes}
                    </CardDescription>
                  </div>

                  <div className="mt-auto flex flex-col gap-3">
                    <Separator />
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2 text-foreground/80">
                        <Droplets className="h-4 w-4 text-primary" />
                        <span>{bean.process}</span>
                      </div>
                      <div className="flex items-center gap-2 text-foreground/80">
                        <Mountain className="h-4 w-4 text-primary" />
                        <span>{bean.elevation}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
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
