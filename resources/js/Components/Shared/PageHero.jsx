import { Card, CardDescription, CardTitle } from "@Components/ui/card";

export default function PageHero({ page, title, description }) {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-6 pt-4">
      <Card className="gap-0 rounded-3xl border-0 bg-secondary px-8 py-14 text-secondary-foreground shadow-md ring-0 md:px-12 md:py-18">
        <p className="text-xs uppercase tracking-[0.25em] text-primary">{page}</p>
        <CardTitle className="mt-3 max-w-3xl text-3xl font-semibold leading-tight text-secondary-foreground md:text-5xl">
          {title}
        </CardTitle>
        <CardDescription className="mt-4 max-w-2xl text-sm leading-relaxed text-secondary-foreground/80 md:text-base">
          {description}
        </CardDescription>
      </Card>
    </section>
  );
}
