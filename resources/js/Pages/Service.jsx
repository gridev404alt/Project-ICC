import { Link } from "@inertiajs/react";
import AppLayout from "@Layouts/AppLayout";
import PageHero from "@Components/Shared/PageHero";
import { Card, CardDescription, CardTitle } from "@Components/ui/card";
import { Button } from "@Components/ui/button";
import { getServices } from "@Constants/Services";
import { useTranslation } from "../i18n";

export default function Service() {
  const { t } = useTranslation("Services");
  const services = getServices(t);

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

      {/* Grid Services Section */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const isEven = index % 2 === 0;
            return (
              <Card
                key={service.title}
                className={`group flex flex-col justify-between rounded-3xl border-0 p-8 ring-0 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  isEven
                    ? "bg-secondary text-secondary-foreground"
                    : "bg-primary text-primary-foreground"
                }`}
              >
                <div>
                  {/* Icon & Title kiri-kanan seperti pada halaman About */}
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-xs transition-transform duration-300 group-hover:scale-110 md:h-14 md:w-14 ${
                        isEven
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-secondary-foreground"
                      }`}
                    >
                      <service.icon className="h-6 w-6" />
                    </div>

                    <CardTitle className="text-lg font-semibold leading-tight text-inherit">
                      {service.title}
                    </CardTitle>
                  </div>

                  <CardDescription className="mt-4 text-sm leading-relaxed text-inherit opacity-90">
                    {service.desc}
                  </CardDescription>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <Card className="mx-auto sm:w-[80%] rounded-3xl border border-border bg-card p-6 text-center shadow-xs ring-0 sm:p-6 md:p-10">
          <CardTitle className="text-2xl font-semibold text-card-foreground md:text-3xl">
            {t("cta.title")}
          </CardTitle>
          <CardDescription className="mx-auto max-w-xl text-sm leading-relaxed text-muted-foreground">
            {t("cta.desc")}
          </CardDescription>
          <div className="mt-4 flex justify-center">
            <Button
              asChild
              size="lg"
              className="rounded-full px-8 py-6 text-sm font-semibold shadow-md transition-all duration-300 hover:scale-105 hover:shadow-primary/30"
            >
              <Link href="/contact">{t("cta.button")}</Link>
            </Button>
          </div>
        </Card>
      </section>
    </AppLayout>
  );
}
