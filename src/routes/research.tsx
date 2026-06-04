import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { ResearchInterests, ResearchProjects, Publications, Workshops, ContactBand } from "@/components/site/sections";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "Research — Pravin Anna | AI, Machine Learning & Data Science" },
      { name: "description", content: "Research interests, funded projects, and academic activities of Pravin Anna in Artificial Intelligence, Machine Learning, NLP, Computer Vision, and IoT." },
      { property: "og:title", content: "Research — Pravin Anna" },
      { property: "og:description", content: "Research interests, projects, and publications." },
      { property: "og:url", content: "/research" },
    ],
    links: [{ rel: "canonical", href: "/research" }],
  }),
  component: ResearchPage,
});

function ResearchPage() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Research" title="Inquiry, impact, and innovation" subtitle="Bridging foundational AI research with real-world applications." />
      <ResearchInterests />
      <ResearchProjects />
      <Publications compact />
      <Workshops />
      <ContactBand />
    </SiteLayout>
  );
}
