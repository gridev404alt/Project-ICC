import { Mail, MapPin, Phone, Send } from "lucide-react";
import AppLayout from "@Layouts/AppLayout";
import PageHero from "@Components/Shared/PageHero";
import { Card, CardContent, CardDescription, CardTitle } from "@Components/ui/card";
import { Label } from "@Components/ui/label";
import { Textarea } from "@Components/ui/textarea";
import { Input } from "@Components/ui/input";
import { Button } from "@Components/ui/button";

export default function Contact() {
  return (
    <AppLayout
      title="Contact"
      description="Hubungi tim Indonesia Coffee Center untuk kemitraan, konsultasi, atau pertanyaan seputar layanan kami."
      keywords="kontak icc, hubungi indonesia coffee center, kemitraan kopi, kerja sama roastery, kantor icc jakarta, call center icc"
    >
      <PageHero
        page="Contact"
        title="Mari bicara tentang kopi"
        description="Punya pertanyaan tentang katalog, kemitraan, atau layanan kami? Tim Indonesia Coffee Center siap merespons dalam 1x24 jam."
      />

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid items-start gap-8 lg:grid-cols-5">
          {/* Informasi Kontak */}
          <aside className="space-y-5 lg:col-span-2">
            <Card className="rounded-3xl border-0 bg-primary p-8 text-primary-foreground shadow-md ring-0 md:p-10">
              <CardTitle className="text-2xl font-semibold text-primary-foreground md:text-3xl">
                Informasi kontak
              </CardTitle>
              <CardDescription className="text-sm leading-relaxed text-primary-foreground/90">
                Tim kami tersedia Senin sampai Jumat, pukul 09.00 sampai 18.00 WIB.
              </CardDescription>

              <CardContent className="space-y-6 p-0 text-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground shadow-xs">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-primary-foreground/75">
                      Email
                    </p>
                    <p className="mt-0.5 font-medium text-primary-foreground">hello@icc.co.id</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground shadow-xs">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-primary-foreground/75">
                      Telepon
                    </p>
                    <p className="mt-0.5 font-medium text-primary-foreground">+62 21 0000 0000</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground shadow-xs">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-primary-foreground/75">
                      Workshop
                    </p>
                    <p className="mt-0.5 font-medium leading-relaxed text-primary-foreground">
                      Gedung Pusat Agrikultur Modern, Lantai 1 dan 2<br />
                      Jl. Kopi Nusantara No. 10, Jakarta
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </aside>

          {/* Form Kirim Pesan */}
          <Card className="rounded-3xl border border-border bg-card p-8 shadow-xs ring-0 md:p-10 lg:col-span-3">
            <form className="space-y-6" onSubmit={(event) => event.preventDefault()}>
              <div>
                <CardTitle className="text-2xl font-semibold text-card-foreground md:text-3xl">
                  Kirim pesan
                </CardTitle>
                <CardDescription className="mt-5 text-sm text-muted-foreground">
                  Isi formulir di bawah dan tim kami akan menghubungi Anda kembali.
                </CardDescription>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Nama lengkap" placeholder="Nama Anda" />
                <Field label="Email" type="email" placeholder="email@domain.com" />
                <Field label="Perusahaan" placeholder="Opsional" />
                <Field label="Topik" placeholder="Kemitraan, katalog, dll." />
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Pesan
                </Label>
                <Textarea
                  rows={5}
                  placeholder="Ceritakan kebutuhan Anda..."
                  className="min-h-[140px] rounded-2xl border-input bg-background p-4 text-sm transition focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="inline-flex items-center gap-2 rounded-full bg-secondary px-8 py-5 text-sm font-semibold text-secondary-foreground shadow-md transition-all duration-300 hover:scale-105 hover:bg-secondary/90 hover:shadow-secondary/30"
              >
                <Send className="h-4 w-4" />
                <span>Kirim pesan</span>
              </Button>
            </form>
          </Card>
        </div>
      </section>
    </AppLayout>
  );
}

function Field({ label, type = "text", placeholder }) {
  return (
    <div className="space-y-2">
      <Label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </Label>
      <Input
        type={type}
        placeholder={placeholder}
        className="h-11 rounded-xl border-input bg-background px-4 text-sm transition focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
      />
    </div>
  );
}
