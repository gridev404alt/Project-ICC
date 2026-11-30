import { Link } from "@inertiajs/react";
import { BadgeCheck, BookOpen, Coffee, FlaskConical, Sprout, Truck } from "lucide-react";
import AppLayout from "@Layouts/AppLayout";
import PageHero from "@Components/Shared/PageHero";
import { Card, CardDescription, CardTitle } from "@Components/ui/card";
import { Button } from "@Components/ui/button";

const services = [
  {
    icon: Sprout,
    title: "Layanan Agronomi",
    desc: "Konsultasi budidaya, pemilihan varietas, dan pendampingan teknis bagi petani kopi.",
  },
  {
    icon: FlaskConical,
    title: "Cupping dan Quality Control",
    desc: "Penilaian SCA, lab QC, dan sertifikasi mutu green beans sebelum masuk katalog.",
  },
  {
    icon: Truck,
    title: "Logistik dan Distribusi",
    desc: "Jaringan distribusi terintegrasi dari kebun ke roastery mitra di seluruh Indonesia.",
  },
  {
    icon: BookOpen,
    title: "Edukasi dan Riset",
    desc: "Publikasi jurnal, workshop barista, dan kelas Q grader bersertifikasi.",
  },
  {
    icon: Coffee,
    title: "Roastery Partnership",
    desc: "Kemitraan supply green beans premium untuk roastery dengan harga transparan.",
  },
  {
    icon: BadgeCheck,
    title: "Sertifikasi Mitra",
    desc: "Program sertifikasi outlet dan roastery ICC untuk menjaga standar pelayanan.",
  },
];

export default function Service() {
  return (
    <AppLayout
      title="Service"
      description="Layanan ICC meliputi agronomi, quality control, logistik, edukasi, dan kemitraan roastery."
    >
      <PageHero
        page="Layanan Kami"
        title="Solusi Terintegrasi Industri Kopi"
        description="Indonesia Coffee Center menyediakan layanan terintegrasi mulai dari hulu hingga hilir untuk petani, roastery, dan outlet."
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
                  {/* Icon Container with contrasting brand accent */}
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl shadow-xs transition-transform duration-300 group-hover:scale-110 ${
                      isEven
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground"
                    }`}
                  >
                    <service.icon className="h-6 w-6" />
                  </div>

                  <CardTitle className="mt-6 text-2xl font-semibold leading-tight text-inherit">
                    {service.title}
                  </CardTitle>

                  <CardDescription className="mt-3 text-sm leading-relaxed text-inherit opacity-90">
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
            Tertarik menjadi mitra ICC?
          </CardTitle>
          <CardDescription className="mx-auto max-w-xl text-sm leading-relaxed text-muted-foreground">
            Tim kami siap membantu merancang skema kemitraan yang sesuai kebutuhan bisnis Anda.
          </CardDescription>
          <div className="mt-4 flex justify-center">
            <Button
              asChild
              size="lg"
              className="rounded-full px-8 py-6 text-sm font-semibold shadow-md transition-all duration-300 hover:scale-105 hover:shadow-primary/30"
            >
              <Link href="/contact">Hubungi Tim Kami</Link>
            </Button>
          </div>
        </Card>
      </section>
    </AppLayout>
  );
}
