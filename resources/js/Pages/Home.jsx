import { Link } from "@inertiajs/react";
import { ArrowRight, BadgeCheck, ChevronLeft, ChevronRight } from "lucide-react";
import AppLayout from "@Layouts/AppLayout";
import coffeeBeans from "@Components/Assets/coffee-beans.jpg";
import coffeeShop from "@Components/Assets/coffee-shop.jpg";
import heroCoffee from "@Components/Assets/hero-coffee.jpg";
import { Separator } from "@Components/ui/separator";
import { Card } from "@Components/ui/card";
import { Button } from "@Components/ui/button";
import { Partners } from "@Constants/Partners";

export default function Home() {
  return (
    <AppLayout
      title="Home"
      description="Ekosistem digital untuk eksplorasi katalog kopi, layanan agronomi, outlet mitra, dan riset industri kopi Indonesia."
      keywords="kopi indonesia, indonesia coffee center, icc, biji kopi nusantara, green beans indonesia, specialty coffee, roastery indonesia, ekosistem kopi"
    >
      {/* Hero Banner Section */}
      <section className="mx-auto max-w-7xl px-6 pt-4">
        <Card className="relative overflow-hidden rounded-3xl border-0 p-0 py-0 shadow-xl ring-0">
          <img
            src={heroCoffee}
            alt="Indonesia Coffee Center"
            className="h-[460px] w-full object-cover transition-transform duration-700 ease-out md:h-[560px]"
            width={1920}
            height={1080}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/25 to-black/60" />

          {/* Slider navigation arrows */}
          <button
            type="button"
            aria-label="Previous"
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2.5 backdrop-blur-md transition-all hover:bg-white/40 hover:scale-110 active:scale-95"
          >
            <ChevronLeft className="h-5 w-5 text-white" />
          </button>
          <button
            type="button"
            aria-label="Next"
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2.5 backdrop-blur-md transition-all hover:bg-white/40 hover:scale-110 active:scale-95"
          >
            <ChevronRight className="h-5 w-5 text-white" />
          </button>

          {/* Hero Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <h1 className="max-w-2xl text-3xl font-semibold leading-tight text-white md:text-4xl lg:text-5xl">
              Menghubungkan Rasa Kopi Nusantara
              <br />
              Dengan Satu Genggaman
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/85 md:text-base">
              Selamat datang di Indonesia Coffee Center (ICC). Ekosistem digital untuk
              mengeksplorasi katalog kopi pilihan, layanan agronomi, sebaran outlet mitra, serta
              riset industri kopi terbaik dari hulu ke hilir.
            </p>
            <Button
              asChild
              size="lg"
              className="mt-6 rounded-full px-8 py-6 text-sm font-semibold shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-primary/30"
            >
              <Link href="/catalog">Jelajahi Katalog Kopi</Link>
            </Button>
          </div>

          {/* Left Bottom Badges */}
          <div className="absolute bottom-5 left-6 flex items-center gap-3">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-7 w-7 rounded-full border-2 border-white bg-gradient-to-br from-amber-200 to-amber-600 shadow-xs"
                />
              ))}
            </div>
            <div className="text-[10px] leading-tight text-white/90">
              <div className="font-medium">Hub Kopi Digital Global</div>
              <div className="opacity-80">Yang Terintegrasi</div>
            </div>
          </div>

          {/* Right Bottom Quick Links */}
          <div className="absolute bottom-5 right-6 hidden items-center gap-6 text-sm text-white md:flex">
            <Link
              href="/service"
              className="group flex items-center gap-1.5 transition-colors hover:text-primary"
            >
              <span>Service</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1" />
            </Link>
            <Link
              href="/outlet"
              className="group flex items-center gap-1.5 transition-colors hover:text-primary"
            >
              <span>Outlet Kami</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="group flex items-center gap-1.5 transition-colors hover:text-primary"
            >
              <span>Hubungi Kami</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1" />
            </Link>
          </div>
        </Card>
      </section>

      {/* Intro Description & Separator */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-3">
          <p className="text-sm font-semibold tracking-wider text-foreground">ICC @2026</p>
          <Separator className="h-px bg-foreground/50" />
          <p className="text-sm leading-relaxed text-foreground/80">
            Perjalanan panjang kami untuk senantiasa berbakti bagi negeri, memberikan kontribusi
            terbaik di setiap kepingan kopi yang Anda terima hari ini.
          </p>
        </div>
      </section>

      {/* Bento Grid Features Section */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Column 1: Stats & Service Card */}
          <div className="flex flex-col gap-5">
            <Card className="rounded-3xl border-0 bg-primary p-6 text-primary-foreground shadow-md ring-0">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-wider opacity-85">
                    Volume Katalog
                    <br />
                    Green Beans Terdata
                  </p>
                  <p className="mt-3 text-4xl font-bold tracking-tight">
                    824
                    <span className="ml-1 text-xs font-normal opacity-85">Ton/Tahun</span>
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-wider opacity-85">
                    Outlet dan Roastery
                    <br />
                    Semua Mitra
                  </p>
                  <p className="mt-3 text-4xl font-bold tracking-tight">
                    42
                    <span className="ml-1 text-xs font-normal opacity-85">Titik</span>
                  </p>
                </div>
              </div>
              <p className="mt-6 text-[10px] opacity-75">ICC @2026</p>
            </Card>

            <Link
              href="/service"
              className="group flex items-center justify-between rounded-3xl bg-secondary p-6 text-secondary-foreground shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <h3 className="text-2xl font-semibold leading-tight">
                Service
                <br />
                Pelayanan Kami
              </h3>
              <div className="rounded-full bg-primary p-3 shadow-sm transition-transform duration-300 group-hover:scale-110">
                <BadgeCheck className="h-7 w-7 text-secondary" strokeWidth={2.5} />
              </div>
            </Link>
          </div>

          {/* Column 2: Catalog Feature Card */}
          <Link
            href="/catalog"
            className="group relative block overflow-hidden rounded-3xl shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
          >
            <img
              src={coffeeBeans}
              alt="Katalog Kopi"
              className="h-full min-h-[380px] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              loading="lazy"
              width={800}
              height={800}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />
            <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold leading-tight">
                    Semua
                    <br />
                    Katalog Kami
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/85">
                    Eksplorasi beragam jenis kopi Indonesia lengkap dengan skor cupping, profil
                    proses, dan elevasi lahan.
                  </p>
                </div>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-md transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:translate-x-1">
                  <ArrowRight className="h-5 w-5" />
                </div>
              </div>
            </div>
          </Link>

          {/* Column 3: Blog Feature Card */}
          <Link
            href="/blog"
            className="group relative block overflow-hidden rounded-3xl shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
          >
            <img
              src={coffeeShop}
              alt="Artikel dan Jurnal"
              className="h-full min-h-[380px] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              loading="lazy"
              width={800}
              height={800}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />
            <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold leading-tight">
                    Artikel dan
                    <br />
                    Jurnal Hari Ini
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/85">
                    Publikasi artikel edukatif reguler seputar tren pasar kopi dunia, riset
                    fermentasi terbaru, hingga tips produktivitas petani lokal.
                  </p>
                </div>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-md transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:translate-x-1">
                  <ArrowRight className="h-5 w-5" />
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Partners Corporate Network Section */}
      <section className="mx-auto max-w-7xl px-6 py-14">
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
          Semua mitra dalam pelayanan kami
        </p>
        <Card className="rounded-3xl border-0 bg-primary px-8 py-10 shadow-lg ring-0">
          <div className="grid grid-cols-2 items-center gap-4 sm:grid-cols-3 md:grid-cols-5">
            {Partners.map((partner) => (
              <div
                key={partner}
                className="flex h-12 items-center justify-center rounded-2xl bg-white/10 px-4 text-center text-sm font-semibold tracking-wider text-primary-foreground backdrop-blur-xs transition-all duration-200 hover:bg-white/20 hover:scale-105"
              >
                {partner}
              </div>
            ))}
          </div>
        </Card>
      </section>
    </AppLayout>
  );
}
