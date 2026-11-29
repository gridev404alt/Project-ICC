import { ArrowRight } from "lucide-react";
import AppLayout from "@Layouts/AppLayout";
import PageHero from "@Components/Shared/PageHero";
import { Card, CardDescription, CardTitle } from "@Components/ui/card";
import { Badge } from "@Components/ui/badge";
import { Separator } from "@Components/ui/separator";

const articles = [
  {
    tag: "Riset",
    title: "Anaerobic Natural: Fermentasi yang Mengubah Profil Cup",
    date: "12 Jun 2026",
    read: "6 min",
    excerpt:
      "Bagaimana fermentasi tanpa oksigen menghasilkan profil rasa yang lebih kompleks pada kopi Sumatera.",
  },
  {
    tag: "Pasar",
    title: "Harga Kopi Arabika Global Tembus USD 4.20/lb",
    date: "08 Jun 2026",
    read: "4 min",
    excerpt:
      "Analisis kondisi panen Brazil dan dampaknya terhadap eksportir kopi Indonesia tahun ini.",
  },
  {
    tag: "Petani",
    title: "Pruning yang Tepat: Meningkatkan Yield Hingga 30%",
    date: "02 Jun 2026",
    read: "8 min",
    excerpt: "Panduan teknis pemangkasan tanaman kopi arabika untuk petani di dataran tinggi.",
  },
  {
    tag: "Edukasi",
    title: "Cupping 101: Mengenal Bahasa Rasa Kopi",
    date: "28 Mei 2026",
    read: "5 min",
    excerpt: "Pengantar untuk pemula tentang protokol cupping SCA dan istilah penilaian rasa.",
  },
  {
    tag: "Industri",
    title: "Roastery Mitra ICC Bertambah 12 Titik di Q2 2026",
    date: "20 Mei 2026",
    read: "3 min",
    excerpt: "Ekspansi roastery mitra ICC mencakup Lombok, Manado, dan Pontianak.",
  },
];

export default function Blog() {
  const [feature, ...rest] = articles;

  return (
    <AppLayout
      title="Blog"
      description="Artikel dan jurnal seputar tren pasar kopi dunia, riset metode fermentasi, dan tips produktivitas bagi petani lokal."
    >
      <PageHero
        page="Blog dan Jurnal"
        title="Artikel dan jurnal hari ini"
        description="Publikasi reguler seputar tren pasar kopi dunia, riset metode fermentasi terbaru, hingga tips produktivitas bagi petani lokal."
      />
      <section className="mx-auto max-w-7xl px-6 py-12">
        <article className="grid items-stretch gap-0 overflow-hidden rounded-3xl border border-border md:grid-cols-2">
          <div className="bg-primary p-10 text-primary-foreground">
            <Badge variant="secondary" className="text-xs uppercase tracking-widest opacity-80">Featured - {feature.tag}</Badge>
            <CardTitle className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">
              {feature.title}
            </CardTitle>
            <CardDescription className="mt-4 text-popover text-sm leading-relaxed opacity-90">{feature.excerpt}</CardDescription>
            <p className="mt-8 text-xs opacity-80">
              {feature.date} - {feature.read} read
            </p>
          </div>
          <div className="flex items-center justify-center bg-secondary p-10 text-secondary-foreground">
            <a
              href="#"
              className="group inline-flex items-center gap-2 rounded-full border border-primary px-6 py-3 text-sm font-medium text-primary transition hover:bg-primary hover:text-primary-foreground"
            >
              <span>Baca artikel</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1" />
            </a>
          </div>
        </article>

        {/* Article Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {rest.map((article) => (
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
                  <a
                    href="#"
                    className="flex items-center gap-1.5 font-medium text-primary transition-colors hover:text-primary/80"
                  >
                    <span>Baca artikel</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </AppLayout>
  );
}
