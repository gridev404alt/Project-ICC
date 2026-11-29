import { Facebook, Instagram, Menu, Music2, X } from "lucide-react";
import { Link, usePage } from "@inertiajs/react";
import { useState } from "react";
import { Card } from "@Components/ui/card";
import { Button } from "@Components/ui/button";
import { Badge } from "@Components/ui/badge";
import { Separator } from "@Components/ui/separator";
import { cn } from "@Lib/Utils";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Outlet", href: "/outlet" },
  { label: "Catalog", href: "/catalog" },
  { label: "Blog", href: "/blog" },
  { label: "Service", href: "/service" },
  { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const { url } = usePage();

  return (
    <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-20 items-center justify-between gap-6">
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

          {/* Desktop Socials */}
          <div className="hidden items-center gap-2 rounded-full bg-secondary px-4 py-2 text-primary-foreground md:flex">
            <Instagram className="h-4 w-4" />
            <Music2 className="h-4 w-4" />
            <Facebook className="h-4 w-4" />
          </div>

          {/* Mobile Hamburger Toggle */}
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => setIsOpen((open) => !open)}
            className="h-11 w-11 rounded-xl border-border bg-background/80 text-foreground transition hover:bg-muted md:hidden"
            aria-label="Toggle navigation"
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
            className="fixed inset-0 top-20 z-40 bg-black/40 backdrop-blur-xs md:hidden"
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

              {/* Separator Divider */}
              <Separator className="my-3" />

              {/* Social Media Links */}
              <div className="flex items-center justify-between rounded-xl bg-secondary px-4 py-3 text-secondary-foreground">
                <span className="text-xs font-medium opacity-90">Sosial Media</span>
                <div className="flex items-center gap-4">
                  <a href="#" aria-label="Instagram" className="transition hover:opacity-80">
                    <Instagram className="h-4 w-4" />
                  </a>
                  <a href="#" aria-label="TikTok" className="transition hover:opacity-80">
                    <Music2 className="h-4 w-4" />
                  </a>
                  <a href="#" aria-label="Facebook" className="transition hover:opacity-80">
                    <Facebook className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </Card>
          </div>
        </>
      )}
    </header>
  );
}
