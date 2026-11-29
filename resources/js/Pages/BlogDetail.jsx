import { useState } from "react";
import { Link } from "@inertiajs/react";
import { ArrowLeft, ArrowRight, Calendar, Check, Clock, Share2 } from "lucide-react";
import AppLayout from "@Layouts/AppLayout";
import { Card, CardDescription, CardTitle } from "@Components/ui/card";
import { Badge } from "@Components/ui/badge";
import { Button } from "@Components/ui/button";
import { Separator } from "@Components/ui/separator";
import { Articles } from "@Constants/Articles";

export default function BlogDetail({ slug }) {
  const [copied, setCopied] = useState(false);

  // Ambil data artikel berdasarkan slug dari URL
  const article = Articles.find((item) => item.slug === slug) || Articles[0];

  // Artikel rekomendasi terkait (di luar artikel aktif)
  const relatedArticles = Articles.filter((item) => item.slug !== article.slug).slice(0, 2);

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <AppLayout
      title={article.title}
      description={article.excerpt}
      keywords={`${article.title}, ${article.category || "kopi"}, artikel kopi icc, blog kopi indonesia`}
    >
      {/* Navigasi Kembali */}
      <div className="mx-auto max-w-4xl px-6 pt-6">
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="group -ml-3 gap-2 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <Link href="/blog">
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 ease-out group-hover:-translate-x-1" />
            <span>Kembali ke Blog</span>
          </Link>
        </Button>
      </div>

      {/* Header Artikel */}
      <header className="mx-auto max-w-4xl px-6 pt-6">
        <div className="flex flex-wrap items-center gap-3">
          <Badge
            variant="outline"
            className="rounded-full border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary"
          >
            {article.tag}
          </Badge>
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Calendar className="h-3.5 w-3.5 text-primary" />
            {article.date}
          </span>
          <span className="text-muted-foreground">•</span>
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5 text-primary" />
            {article.read} read
          </span>
        </div>

        <h1 className="mt-5 text-3xl font-semibold leading-tight text-foreground md:text-5xl">
          {article.title}
        </h1>

        <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
          {article.excerpt}
        </p>

        {/* Profil Penulis & Tombol Share */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-border py-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary font-semibold text-secondary-foreground shadow-xs">
              {article.author.avatar}
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">{article.author.name}</p>
              <p className="text-xs text-muted-foreground">{article.author.role}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleShare}
              className="gap-2 rounded-full text-xs font-medium"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-primary" />
              ) : (
                <Share2 className="h-3.5 w-3.5" />
              )}
              <span>{copied ? "Tautan Tersalin!" : "Bagikan"}</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Banner Gambar Utama */}
      <div className="mx-auto max-w-4xl px-6 pt-8">
        <Card className="overflow-hidden rounded-3xl border border-border p-0 shadow-md ring-0">
          <img
            src={article.image}
            alt={article.title}
            className="h-[320px] w-full object-cover md:h-[440px]"
          />
        </Card>
      </div>

      {/* Konten Utama Artikel */}
      <main className="mx-auto max-w-3xl px-6 py-12">
        <article className="space-y-6">
          {article.content.map((block, index) => {
            if (block.type === "paragraph") {
              return (
                <p key={index} className="text-base leading-relaxed text-foreground/85 md:text-lg">
                  {block.text}
                </p>
              );
            }
            if (block.type === "heading") {
              return (
                <h2
                  key={index}
                  className="pt-6 text-2xl font-semibold leading-snug text-foreground md:text-3xl"
                >
                  {block.text}
                </h2>
              );
            }
            if (block.type === "quote") {
              return (
                <Card
                  key={index}
                  className="my-8 rounded-2xl border-l-4 border-l-primary border-t-0 border-r-0 border-b-0 bg-primary/10 p-6 shadow-xs ring-0 md:p-8"
                >
                  <blockquote className="text-base italic leading-relaxed text-foreground md:text-lg">
                    "{block.text}"
                  </blockquote>
                  {block.author && (
                    <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-primary">
                      — {block.author}
                    </p>
                  )}
                </Card>
              );
            }
            if (block.type === "list") {
              return (
                <Card
                  key={index}
                  className="my-6 rounded-2xl border border-border bg-card p-6 shadow-xs ring-0 md:p-8"
                >
                  <ul className="space-y-3.5 text-sm leading-relaxed text-foreground/85 md:text-base">
                    {block.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              );
            }
            return null;
          })}
        </article>

        {/* Footer Tag Kategori */}
        <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-border pt-6">
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Kategori:
          </span>
          <Badge
            variant="outline"
            className="rounded-full border-primary/20 bg-primary/10 text-primary"
          >
            {article.tag}
          </Badge>
          <Badge variant="outline" className="rounded-full border-border text-muted-foreground">
            Kopi Indonesia
          </Badge>
          <Badge variant="outline" className="rounded-full border-border text-muted-foreground">
            Specialty Coffee
          </Badge>
        </div>
      </main>

      {/* Bagian Rekomendasi Artikel Terkait */}
      <section className="border-t border-border bg-muted/30 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-primary">Rekomendasi Bacaan</p>
              <h3 className="mt-2 text-2xl font-semibold text-foreground md:text-3xl">
                Artikel Terkait
              </h3>
            </div>
            <Button
              asChild
              variant="outline"
              className="group hidden rounded-full gap-2 px-4 sm:inline-flex"
            >
              <Link href="/blog">
                <span>Lihat Semua Artikel</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {relatedArticles.map((rel) => (
              <Card
                key={rel.slug}
                className="group flex flex-col justify-between rounded-3xl border border-border bg-card p-6 shadow-xs ring-0 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl sm:p-8"
              >
                <div>
                  <Badge
                    variant="outline"
                    className="rounded-full border-primary/20 bg-primary/10 text-xs font-semibold uppercase tracking-wider text-primary"
                  >
                    {rel.tag}
                  </Badge>

                  <CardTitle className="mt-4 text-xl font-semibold leading-snug text-card-foreground transition-colors group-hover:text-primary">
                    {rel.title}
                  </CardTitle>

                  <CardDescription className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {rel.excerpt}
                  </CardDescription>
                </div>

                <div className="mt-6 flex flex-col gap-4">
                  <Separator />
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>
                      {rel.date} • {rel.read} read
                    </span>
                    <Link
                      href={`/blog/${rel.slug}`}
                      className="flex items-center gap-1.5 font-medium text-primary transition-colors hover:text-primary/80"
                    >
                      <span>Baca artikel</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Tombol Lihat Semua Artikel di Bagian Bawah pada Mode Mobile (Tengah) */}
          <div className="mt-8 flex justify-center sm:hidden">
            <Button asChild variant="outline" className="group rounded-full gap-2 px-4">
              <Link href="/blog">
                <span>Lihat Semua Artikel</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}
