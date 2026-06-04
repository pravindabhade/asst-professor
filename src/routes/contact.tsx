import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { ContactForm, ContactInfo } from "@/components/site/sections";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Pravin Anna | JSPM University Pune" },
      { name: "description", content: "Get in touch with Pravin Anna, Assistant Professor in Data Science & AI at JSPM University Pune, for collaborations, talks, and student mentorship." },
      { property: "og:title", content: "Contact — Pravin Anna" },
      { property: "og:description", content: "Send a message or reach out via email." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Contact" title="Let's connect" subtitle="Open to academic collaborations, invited talks, and student mentorship." />
      <section className="bg-background">
        <div className="container-x grid gap-8 py-20 lg:grid-cols-[1.2fr_1fr]">
          <ContactForm />
          <ContactInfo />
        </div>
      </section>
    </SiteLayout>
  );
}
