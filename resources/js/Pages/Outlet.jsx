import { Clock, MapPin, Phone } from "lucide-react";
import AppLayout from "@Layouts/AppLayout";
import PageHero from "@Components/Shared/PageHero";
import { Separator } from "@Components/ui/separator";
import { Card, CardDescription, CardTitle } from "@Components/ui/card";
import { Outlets } from "@Constants/Outlets";

export default function Outlet() {
  return (
    <AppLayout
      title="Outlet"
      description="Temukan outlet dan roastery mitra Indonesia Coffee Center di berbagai kota di Indonesia."
      keywords="outlet kopi icc, roastery mitra, kedai kopi mitra, lokasi outlet icc, jaringan coffee shop indonesia, coffee roaster jakarta"
    >
      <PageHero
        page="Outlet Kami"
        title="42 outlet dan roastery mitra di seluruh Indonesia"
        description="Kunjungi outlet ICC dan mitra roastery kami di kota terdekat dengan standar kualitas Indonesia Coffee Center."
      />
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {Outlets.map((outlet) => (
            <Card
              key={outlet.name}
              className="group flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-xs ring-0 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                    {outlet.city}
                  </p>
                  <CardTitle className="mt-1 text-lg font-semibold text-card-foreground">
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
            </Card>
          ))}
        </div>
      </section>
    </AppLayout>
  );
}
