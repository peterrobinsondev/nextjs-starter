import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { PageContent } from "./page-content";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[1600px] flex-1 px-6 py-8">
        <PageContent />
      </main>

      <SiteFooter />
    </div>
  );
}