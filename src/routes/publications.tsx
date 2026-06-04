import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { Publications, ContactBand } from "@/components/site/sections";

export const Route = createFileRoute("/publications")({
  head: () => ({
    meta: [
      { title: "Publications — Pravin Anna | Journals, Conferences, Books & Patents" },
      { name: "description", content: "Searchable list of publications by Pravin Anna across journals, conferences, book chapters, books, and patents in AI, ML, NLP, and Data Science." },
      { property: "og:title", content: "Publications — Pravin Anna" },
      { property: "og:description", content: "Research publications with search and filter." },
      { property: "og:url", content: "/publications" },
    ],
    links: [{ rel: "canonical", href: "/publications" }],
  }),
  component: PublicationsPage,
});

function PublicationsPage() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Publications" title="Peer-reviewed research output" subtitle="Journals, conferences, book chapters, books, and patents." />
      <Publications />
      <ContactBand />
    </SiteLayout>
  );
}
