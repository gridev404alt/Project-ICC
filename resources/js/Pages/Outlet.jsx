import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import AppLayout from "@Layouts/AppLayout";
import PageHero from "@Components/Shared/PageHero";
import { Separator } from "@Components/ui/separator";
import { Card, CardContent, CardDescription, CardTitle } from "@Components/ui/card";
import { Outlets } from "@Constants/Outlets";
import { useTranslation } from "../i18n";

export default function Outlet() {
  const { t } = useTranslation("Outlet");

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

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {Outlets.map((outlet) => (
            <a
              key={outlet.name}
              href={outlet.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block h-full rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Card className="flex h-full flex-col gap-0 overflow-hidden rounded-3xl border border-border bg-card p-0 shadow-xs ring-0 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-primary/50 group-hover:shadow-lg">
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={outlet.image}
                    alt={outlet.name}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  <div className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-primary shadow-xs backdrop-blur-xs transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>

                <CardContent className="flex flex-1 flex-col gap-4 p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                        {outlet.city}
                      </p>
                      <CardTitle className="mt-1 text-lg font-semibold text-card-foreground transition-colors group-hover:text-primary">
                        {outlet.name}
                      </CardTitle>
                    </div>
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                      <MapPin className="h-4 w-4" />
                    </div>
                  </div>
                  <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                    {outlet.address}
                  </CardDescription>
                  <Separator />
                  <div className="mt-auto space-y-2 text-sm text-foreground/80">
                    <p className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-primary" /> {outlet.phone}
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary" /> {outlet.hours}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
      </section>
    </AppLayout>
  );
}
