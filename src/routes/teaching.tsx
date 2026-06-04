import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { CoursesTaught, StudentGuidance, Workshops, Gallery, ContactBand } from "@/components/site/sections";

export const Route = createFileRoute("/teaching")({
  head: () => ({
    meta: [
      { title: "Teaching — Pravin Anna | Data Science & AI Courses, JSPM University" },
      { name: "description", content: "Courses taught, student mentorship, workshops and faculty development programs by Pravin Anna at JSPM University Pune." },
      { property: "og:title", content: "Teaching — Pravin Anna" },
      { property: "og:description", content: "Courses, mentorship, and academic activities." },
      { property: "og:url", content: "/teaching" },
    ],
    links: [{ rel: "canonical", href: "/teaching" }],
  }),
  component: TeachingPage,
});

function TeachingPage() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Teaching" title="Curriculum, mentorship, and impact" subtitle="A student-centered approach to Data Science and Artificial Intelligence education." />
      <CoursesTaught />
      <StudentGuidance />
      <Workshops />
      <Gallery />
      <ContactBand />
    </SiteLayout>
  );
}
