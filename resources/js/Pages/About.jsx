import { Globe2, Leaf, Target, Users } from "lucide-react";
import AppLayout from "@Layouts/AppLayout";
import PageHero from "@Components/Shared/PageHero";
import { Card, CardContent, CardDescription, CardTitle } from "@Components/ui/card";

const values = [
  {
    icon: Leaf,
    title: "Keberlanjutan",
    desc: "Mendukung praktik pertanian kopi yang berkelanjutan dan ramah lingkungan.",
  },
  {
    icon: Globe2,
    title: "Jangkauan Global",
    desc: "Menghubungkan kopi nusantara dengan pasar dunia melalui ekosistem digital.",
  },
  {
    icon: Users,
    title: "Pemberdayaan Petani",
    desc: "Memberi akses, edukasi, dan harga yang adil bagi petani kopi Indonesia.",
  },
  {
    icon: Target,
    title: "Kualitas Terbaik",
    desc: "Kurasi katalog dengan standar cupping internasional di setiap kepingannya.",
  },
];

const missionItems = [
  "Mengkurasi katalog green beans berstandar internasional.",
  "Memberdayakan petani dengan teknologi agronomi modern.",
  "Membangun jaringan outlet dan roastery mitra di seluruh Indonesia.",
  "Menerbitkan riset dan artikel edukatif seputar industri kopi.",
];

export default function About() {
  return (
    <AppLayout
      title="About"
      description="Mengenal Indonesia Coffee Center: visi, misi, dan komitmen menghubungkan ekosistem kopi nusantara dari hulu ke hilir."
    >
      <PageHero
        eyebrow="About ICC"
        title="Gerbang digital komoditas kopi nusantara"
        description="Indonesia Coffee Center hadir sebagai jembatan antara petani, roastery, outlet, dan penikmat kopi di seluruh Indonesia."
      />

      {/* Visi & Misi Section */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-2">
          {/* Card Visi */}
          <Card className="rounded-3xl border-0 bg-primary p-8 text-primary-foreground shadow-md ring-0 md:p-10">
            <CardTitle className="text-xs font-semibold uppercase tracking-[0.3em] opacity-85">
              Visi
            </CardTitle>
            <CardDescription className="mt-4 text-2xl font-semibold leading-snug text-primary-foreground">
              Menjadi ekosistem kopi terintegrasi nomor satu di Asia Tenggara, mengangkat citra kopi
              Indonesia ke panggung dunia.
            </CardDescription>
          </Card>

          {/* Card Misi dengan Bulletin List */}
          <Card className="rounded-3xl border border-border bg-card p-8 shadow-xs ring-0 md:p-10">
            <CardTitle className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              Misi
            </CardTitle>
            <CardContent className="mt-4 p-0">
              <ul className="space-y-3.5 text-sm leading-relaxed text-card-foreground/85">
                {missionItems.map((mission) => (
                  <li key={mission} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{mission}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Nilai yang Dipegang */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <h2 className="text-2xl font-semibold text-foreground">Nilai yang kami pegang</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <Card
              key={value.title}
              className="group rounded-3xl border border-border bg-card p-6 shadow-xs ring-0 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-xs transition-transform duration-300 group-hover:scale-110">
                  <value.icon className="h-5 w-5" />
                </div>
                <CardTitle className="text-base font-semibold leading-snug text-card-foreground">
                  {value.title}
                </CardTitle>
              </div>
              <CardDescription className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {value.desc}
              </CardDescription>
            </Card>
          ))}
        </div>
      </section>

      {/* Statistik Section */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <Card className="rounded-3xl border-0 bg-secondary p-8 text-secondary-foreground shadow-lg ring-0 md:p-10">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              ["824", "Ton green beans/tahun"],
              ["42", "Outlet dan roastery mitra"],
              ["120+", "Petani binaan"],
              ["8", "Provinsi penghasil"],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="text-4xl font-bold tracking-tight text-primary lg:text-5xl">
                  {value}
                </p>
                <p className="mt-2 text-sm opacity-80">{label}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </AppLayout>
  );
}
