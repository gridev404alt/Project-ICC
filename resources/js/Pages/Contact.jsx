import { Mail, MapPin, Phone, Send } from "lucide-react";
import AppLayout from "@Layouts/AppLayout";
import PageHero from "@Components/Shared/PageHero";
import { Card, CardContent, CardDescription, CardTitle } from "@Components/ui/card";
import { Label } from "@Components/ui/label";
import { Textarea } from "@Components/ui/textarea";
import { Input } from "@Components/ui/input";
import { Button } from "@Components/ui/button";
import { useTranslation } from "../i18n";

export default function Contact() {
  const { t } = useTranslation("Contact");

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
        <div className="grid items-start gap-8 lg:grid-cols-5">
          {/* Informasi Kontak */}
          <aside className="space-y-5 lg:col-span-2">
            <Card className="rounded-3xl border-0 bg-primary p-8 text-primary-foreground shadow-md ring-0 md:p-10">
              <CardTitle className="text-2xl font-semibold text-primary-foreground md:text-3xl">
                {t("card.info")}
              </CardTitle>
              <CardDescription className="text-sm leading-relaxed text-primary-foreground/90">
                {t("card.desc")}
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
                      No. Telp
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
                      {t("card.addr.line1")}
                      <br />
                      {t("card.addr.line2")}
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
                  {t("card.form.send_message")}
                </CardTitle>
                <CardDescription className="mt-5 text-sm text-muted-foreground">
                  {t("card.form.desc_message")}
                </CardDescription>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label={t("card.form.name")} placeholder={t("card.form.name_placeholder")} />
                <Field label={t("card.form.email")} type="email" placeholder={t("card.form.email_placeholder")} />
                <Field label={t("card.form.company")} placeholder={t("card.form.company_placeholder")} />
                <Field label={t("card.form.topic")} placeholder={t("card.form.topic_placeholder")} />
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {t("card.form.message")}
                </Label>
                <Textarea
                  rows={5}
                  placeholder={t("card.form.message_placeholder")}
                  className="min-h-[140px] rounded-2xl border-input bg-background p-4 text-sm transition focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="inline-flex items-center gap-2 rounded-full bg-secondary px-8 py-5 text-sm font-semibold text-secondary-foreground shadow-md transition-all duration-300 hover:scale-105 hover:bg-secondary/90 hover:shadow-secondary/30"
              >
                <Send className="h-4 w-4" />
                <span>{t("card.form.send_message")}</span>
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
