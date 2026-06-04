import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { About, Qualifications, Experience, Awards, ContactBand } from "@/components/site/sections";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Pravin Anna | Assistant Professor, JSPM University Pune" },
      { name: "description", content: "Academic biography of Pravin Anna — Assistant Professor in Data Science & AI at JSPM University Pune. Qualifications, professional experience, and academic philosophy." },
      { property: "og:title", content: "About — Pravin Anna" },
      { property: "og:description", content: "Academic biography, qualifications and experience." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <PageHero eyebrow="About" title="Educator. Researcher. Mentor." subtitle="Building a foundation for the next generation of AI and Data Science professionals." />
      <About />
      <Qualifications />
      <Experience />
      <Awards />
      <ContactBand />
    </SiteLayout>
  );
}
