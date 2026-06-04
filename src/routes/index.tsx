import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import {
  Hero, DashboardStats, About, ResearchInterests, CoursesTaught,
  Publications, StudentGuidance, Awards, ContactBand, FAQ,
} from "@/components/site/sections";
import { PROFILE } from "@/lib/site-data";

const PERSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: PROFILE.designation,
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: PROFILE.institution,
    department: PROFILE.department,
  },
  email: `mailto:${PROFILE.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  knowsAbout: ["Artificial Intelligence", "Machine Learning", "Data Science", "Deep Learning", "Natural Language Processing"],
  url: "/",
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${PROFILE.name} — Assistant Professor, AI & Data Science | JSPM University Pune` },
      { name: "description", content: `Academic portfolio of ${PROFILE.name}, ${PROFILE.designation} in ${PROFILE.program} at ${PROFILE.institution}. Research, teaching, publications and projects in AI, Machine Learning, and Data Science.` },
      { name: "keywords", content: "Pravin Anna, JSPM University, Assistant Professor, Data Science, Artificial Intelligence, Machine Learning, Pune faculty, AI research" },
      { property: "og:title", content: `${PROFILE.name} — Assistant Professor, AI & Data Science` },
      { property: "og:description", content: PROFILE.tagline },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(PERSON_LD) }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <SiteLayout>
      <Hero />
      <DashboardStats />
      <About />
      <ResearchInterests />
      <CoursesTaught />
      <Publications compact />
      <StudentGuidance />
      <Awards />
      <FAQ />
      <ContactBand />
    </SiteLayout>
  );
}
