import { Separator } from "@Components/ui/separator";
import { useTranslation } from "../i18n";

export default function SiteFooter() {
  const { t } = useTranslation("Layout");

  return (
    <footer className="mx-auto mt-16 max-w-7xl px-6 pb-5">
      <Separator />
      <div className="grid grid-cols-1 gap-10 border-border pt-10 md:grid-cols-3">
        <div className="flex flex-col items-start text-left">
          <h4 className="text-base font-semibold text-foreground">{t("footer.brand")}</h4>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            {t("footer.description")}
          </p>
        </div>
        <div className="flex flex-col items-start text-left md:items-center md:text-center">
          <h4 className="text-base font-semibold text-foreground">{t("footer.workshop")}</h4>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {t("footer.addressLine1")}
            <br />
            {t("footer.addressLine2")}
          </p>
        </div>
        <div className="flex flex-col items-start text-left md:items-end md:text-right">
          <h4 className="text-base font-semibold text-foreground">{t("footer.contact")}</h4>
          <div className="mt-3 space-y-1 text-sm text-muted-foreground">
            <p>{t("footer.email")} : hello@icc.co.id</p>
            <p>{t("footer.phone")} : +62 21 0000 0000</p>
            <p>{t("footer.fax")} : 0000-0000</p>
          </div>
        </div>
      </div>
      <Separator className="mt-10" />
      <p className="mt-5 text-center text-xs text-muted-foreground">
        @2026 Indonesia Coffee Center (ICC)
      </p>
    </footer>
  );
}
