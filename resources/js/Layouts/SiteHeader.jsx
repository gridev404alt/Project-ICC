import { Menu, X } from "lucide-react";
import { Link, usePage } from "@inertiajs/react";
import { useState } from "react";
import { Card } from "@Components/ui/card";
import { Button } from "@Components/ui/button";
import { Badge } from "@Components/ui/badge";
import { Separator } from "@Components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@Components/ui/dropdown-menu";
import { cn } from "@Lib/Utils";
import { useTranslation } from "../i18n";
import flagId from "@Components/Assets/flag-id.png";
import flagEn from "@Components/Assets/flag-en.png";

const languages = ["id", "en"];

const flagMap = {
  id: flagId,
  en: flagEn,
};

const LANGUAGE_LABELS = {
  id: "Indonesia",
  en: "English",
};

const getNavItems = (t) => [
  { label: t("nav.home"), href: "/" },
  { label: t("nav.about"), href: "/about" },
  { label: t("nav.outlet"), href: "/outlet" },
  { label: t("nav.catalog"), href: "/catalog" },
  { label: t("nav.blog"), href: "/blog" },
  { label: t("nav.service"), href: "/service" },
  { label: t("nav.contact"), href: "/contact" },
];

export default function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const { url } = usePage();
  const { t, i18n } = useTranslation("Layout");
  const currentLocale = i18n.language;
  const changeLanguage = i18n.changeLanguage;
  const navItems = getNavItems(t);

  return (
    <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-16 items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-12 items-center justify-center rounded-md border border-secondary/20 bg-white/60">
              <span className="font-bold tracking-tighter text-secondary">/CC</span>
            </div>
            <div className="text-[10px] leading-tight text-muted-foreground">
              <div className="font-semibold">ID Indonesia</div>
              <div>Coffee Center</div>
            </div>
          </Link>

          {/* Desktop Navigation with Subtle Shadcn Badge for Active Item */}
          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const isActive =
                url === item.href || (item.href !== "/" && url.startsWith(item.href));

              return isActive ? (
                <Badge
                  key={item.href}
                  asChild
                  variant="outline"
                  className="h-auto rounded-xl border-primary/10 bg-primary/10 px-4 py-2 text-sm font-medium tracking-wide text-primary shadow-none transition-colors"
                >
                  <Link href={item.href}>{item.label}</Link>
                </Badge>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="whitespace-nowrap rounded-xl px-4 py-2 text-sm font-medium tracking-wide text-foreground/70 transition-all duration-200 hover:bg-muted hover:text-primary"
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Language Switcher */}
          <div className="hidden md:flex items-center gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 px-3 text-xs font-medium gap-2 border-border/70 hover:bg-muted/80 shadow-none cursor-pointer rounded-3xl"
                  aria-label={t("nav.switchLanguage")}
                >
                  <img
                    src={flagMap[currentLocale]}
                    alt={LANGUAGE_LABELS[currentLocale]}
                    className="h-3.5 w-5 rounded-xs object-cover"
                  />
                  <span className="font-semibold uppercase">{currentLocale}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-36">
                {languages.map((lang) => (
                  <DropdownMenuItem
                    key={lang}
                    onClick={() => changeLanguage(lang)}
                    className={`text-xs cursor-pointer flex items-center justify-between ${
                      currentLocale === lang ? "font-semibold text-primary" : ""
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <img
                        src={flagMap[lang]}
                        alt={LANGUAGE_LABELS[lang]}
                        className="h-3.5 w-5 rounded-xs object-cover"
                      />
                      <span>{LANGUAGE_LABELS[lang]}</span>
                    </span>
                    {currentLocale === lang && <span className="text-[10px] text-primary">✓</span>}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Mobile Hamburger Toggle */}
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => setIsOpen((open) => !open)}
            className="h-10 w-10 rounded-xl border-border bg-background/80 text-foreground transition hover:bg-muted md:hidden"
            aria-label={t("nav.toggleNav")}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-5 w-5 text-primary" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Header Bottom Separator */}
      <Separator />

      {/* Mobile Menu Overlay & Card */}
      {isOpen && (
        <>
          {/* Backdrop overlay */}
          <div
            className="fixed inset-0 top-16 z-40 bg-black/40 backdrop-blur-xs md:hidden"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />

          {/* Floating Single-layer Card Menu */}
          <div className="absolute inset-x-4 top-full z-50 md:hidden">
            <Card className="max-h-[calc(100vh-5.5rem)] overflow-y-auto rounded-2xl border border-border bg-background p-4 shadow-2xl ring-0">
              <nav className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const isActive =
                    url === item.href || (item.href !== "/" && url.startsWith(item.href));
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-primary/10 font-semibold text-primary"
                          : "text-foreground/80 hover:bg-muted hover:text-foreground",
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <Separator />

              {/* Mobile Language Switcher */}
              <div className="flex gap-2.5 border-border/60">
                {languages.map((lang) => (
                  <Button
                    key={lang}
                    type="button"
                    variant={currentLocale === lang ? "default" : "outline"}
                    onClick={() => {
                      changeLanguage(lang);
                      setIsOpen(false);
                    }}
                    className={cn(
                      "flex-1 h-9 flex items-center justify-center gap-2 rounded-md text-xs font-semibold cursor-pointer shadow-none transition-colors",
                      currentLocale === lang
                        ? "bg-primary text-primary-foreground hover:bg-primary/90"
                        : "border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground",
                    )}
                  >
                    <img
                      src={flagMap[lang]}
                      alt={LANGUAGE_LABELS[lang]}
                      className="h-3.5 w-5 rounded-xs object-cover"
                    />
                    <span>{LANGUAGE_LABELS[lang]}</span>
                  </Button>
                ))}
              </div>
            </Card>
          </div>
        </>
      )}
    </header>
  );
}
