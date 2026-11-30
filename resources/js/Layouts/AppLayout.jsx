import PageMeta from "@Components/Shared/PageMeta";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

export default function AppLayout({ title, description, children }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageMeta title={title} description={description} />
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
