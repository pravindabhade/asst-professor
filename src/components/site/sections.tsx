import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, Download, Mail, BookOpen, Globe, Linkedin, Github,
  CheckCircle2, MapPin, Phone, Calendar, Search, ExternalLink,
} from "lucide-react";
import {
  PROFILE, RESEARCH_INTERESTS, QUALIFICATIONS, EXPERIENCE, COURSES,
  PUBLICATIONS, PROJECTS, STATS, STUDENT_STATS, EVENTS, AWARDS, FAQ_ACADEMIC,
} from "@/lib/site-data";
import portrait from "@/assets/pravin-portrait.jpg";
import heroBg from "@/assets/hero-bg.jpg";

/* ---------- Hero ---------- */
export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img src={heroBg} alt="" className="h-full w-full object-cover opacity-90" width={1920} height={1280} />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-accent/70 to-primary/95" />
        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-accent/40 blur-3xl animate-blob" />
        <div className="absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-primary-glow/40 blur-3xl animate-blob" style={{ animationDelay: "3s" }} />
      </div>
      <div className="container-x grid items-center gap-12 py-20 md:grid-cols-2 md:py-28">
        <div className="animate-fade-up text-primary-foreground">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-emerald-400" /> {PROFILE.institution}
          </span>
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] md:text-6xl">
            {PROFILE.name}
          </h1>
          <p className="mt-3 text-lg font-medium text-white/85 md:text-xl">
            {PROFILE.designation} · {PROFILE.program}
          </p>
          <p className="mt-5 max-w-xl text-base text-white/75 md:text-lg">
            {PROFILE.tagline}
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {["AI", "Machine Learning", "Data Science", "Deep Learning", "NLP"].map((t) => (
              <span key={t} className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur">
                {t}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary shadow-glow transition-smooth hover:scale-105"
            >
              <Download className="h-4 w-4" /> Download CV
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-smooth hover:bg-white/20"
            >
              <Mail className="h-4 w-4" /> Contact Me
            </Link>
          </div>

          <div className="mt-8 flex gap-2">
            {[
              { Icon: BookOpen, href: PROFILE.profiles.googleScholar, label: "Google Scholar" },
              { Icon: Globe, href: PROFILE.profiles.orcid, label: "ORCID" },
              { Icon: Linkedin, href: PROFILE.profiles.linkedin, label: "LinkedIn" },
              { Icon: Github, href: PROFILE.profiles.github, label: "GitHub" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur transition-smooth hover:bg-white/25"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md animate-fade-up md:max-w-none" style={{ animationDelay: "0.2s" }}>
          <div className="absolute -inset-6 rounded-[2rem] gradient-primary opacity-50 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 p-2 shadow-elegant backdrop-blur">
            <img
              src={portrait}
              alt={`${PROFILE.name} portrait`}
              width={896}
              height={1152}
              className="rounded-[1.6rem] object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-3 rounded-2xl glass-dark px-5 py-3 text-white shadow-elegant md:flex">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-white/20">
              <BookOpen className="h-5 w-5" />
            </div>
            <div className="text-left text-xs">
              <div className="font-semibold">25+ Publications</div>
              <div className="text-white/70">180+ citations</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Animated counter ---------- */
function useCount(target: number, run: boolean, duration = 1600) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!run) return;
    const start = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setVal(Math.floor(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, run, duration]);
  return val;
}

function useInView<T extends Element>() {
  const ref = useRef<T | null>(null);
  const [run, setRun] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setRun(true), { threshold: 0.25 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return { ref, run };
}

/* ---------- Dashboard Stats ---------- */
export function DashboardStats() {
  const { ref, run } = useInView<HTMLDivElement>();
  return (
    <section ref={ref} className="border-y border-border bg-surface">
      <div className="container-x grid grid-cols-2 gap-5 py-14 md:grid-cols-3 lg:grid-cols-6">
        {STATS.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="rounded-2xl border border-border bg-card p-5 text-center shadow-card transition-smooth hover:-translate-y-1 hover:shadow-elegant">
              <div className="mx-auto grid h-10 w-10 place-items-center rounded-xl gradient-primary text-primary-foreground">
                <Icon className="h-5 w-5" />
              </div>
              <Counter value={s.value} suffix={s.suffix} run={run} />
              <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Counter({ value, suffix, run }: { value: number; suffix: string; run: boolean }) {
  const n = useCount(value, run);
  return <div className="mt-3 font-display text-2xl font-bold text-gradient md:text-3xl">{n}{suffix}</div>;
}

/* ---------- About ---------- */
export function About() {
  return (
    <section id="about" className="bg-background">
      <div className="container-x grid items-center gap-12 py-20 md:grid-cols-5">
        <div className="md:col-span-2">
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl gradient-primary opacity-20 blur-2xl" />
            <img src={portrait} alt={PROFILE.name} loading="lazy" width={896} height={1152} className="relative rounded-3xl shadow-card" />
          </div>
        </div>
        <div className="md:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">About</p>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
            A faculty member committed to <span className="text-gradient">research-driven education</span>
          </h2>
          <p className="mt-5 text-muted-foreground">
            {PROFILE.name} serves as {PROFILE.designation} in the {PROFILE.department} at {PROFILE.institution},
            anchoring the undergraduate program in Data Science and Artificial Intelligence. With a focus on
            teaching excellence and student-centered learning, his work bridges rigorous academic foundations
            with applied research in Machine Learning, Deep Learning, and Natural Language Processing.
          </p>
          <p className="mt-3 text-muted-foreground">
            He actively mentors undergraduate research, leads workshops and faculty development programs,
            and collaborates with industry on real-world AI problems — empowering the next generation of
            data scientists with both technical depth and ethical awareness.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {["Teaching excellence", "Data Science & AI", "Machine Learning research", "Academic mentoring", "Research-driven education", "Student-centered learning"].map((p) => (
              <li key={p} className="flex items-start gap-2 text-sm text-foreground/85">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {p}
              </li>
            ))}
          </ul>
          <Link to="/about" className="mt-8 inline-flex items-center gap-2 font-semibold text-primary hover:text-accent">
            Read full profile <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- Research Interests ---------- */
export function ResearchInterests() {
  return (
    <section id="research" className="bg-surface">
      <div className="container-x py-20">
        <SectionHead eyebrow="Research Interests" title="Where curiosity meets computation" subtitle="Active areas of inquiry, teaching, and student mentorship." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {RESEARCH_INTERESTS.map(({ icon: Icon, title, desc, impact }) => (
            <div key={title} className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-card transition-smooth hover:-translate-y-1 hover:border-primary hover:shadow-elegant">
              <div className="grid h-12 w-12 place-items-center rounded-xl gradient-primary text-primary-foreground transition-smooth group-hover:scale-110">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                {impact}
              </div>
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/10 opacity-0 transition-smooth group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Qualifications Timeline ---------- */
export function Qualifications() {
  return (
    <section className="bg-background">
      <div className="container-x py-20">
        <SectionHead eyebrow="Academic Qualifications" title="A foundation built on continuous learning" />
        <div className="relative mx-auto mt-12 max-w-4xl">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-primary via-accent to-transparent md:left-1/2" />
          {QUALIFICATIONS.map((q, i) => {
            const Icon = q.icon;
            const left = i % 2 === 0;
            return (
              <div key={q.degree + i} className={`relative mb-10 grid md:grid-cols-2 md:gap-10 ${left ? "" : "md:[&>*:first-child]:order-2"}`}>
                <div className={`pl-12 md:pl-0 ${left ? "md:text-right md:pr-10" : "md:pl-10"}`}>
                  <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    <Calendar className="h-3 w-3" /> {q.year}
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold">{q.degree}</h3>
                  <p className="text-sm text-foreground/80">{q.field}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{q.inst}</p>
                </div>
                <div className="absolute left-0 top-1 grid h-8 w-8 place-items-center rounded-full gradient-primary text-primary-foreground shadow-glow md:left-1/2 md:-translate-x-1/2">
                  <Icon className="h-4 w-4" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Experience ---------- */
export function Experience() {
  return (
    <section className="bg-surface">
      <div className="container-x py-20">
        <SectionHead eyebrow="Professional Experience" title="Academic & research journey" />
        <div className="mx-auto mt-12 max-w-4xl space-y-5">
          {EXPERIENCE.map((e) => (
            <div key={e.role + e.place} className={`rounded-2xl border bg-card p-6 shadow-card transition-smooth hover:shadow-elegant ${e.current ? "border-primary" : "border-border"}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-semibold">{e.role}</h3>
                  <p className="text-sm text-primary">{e.place}</p>
                  <p className="text-xs text-muted-foreground">{e.dept}</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${e.current ? "gradient-primary text-primary-foreground" : "bg-muted text-foreground/70"}`}>
                  {e.period}
                </span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{e.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Courses ---------- */
export function CoursesTaught() {
  return (
    <section id="teaching" className="bg-background">
      <div className="container-x py-20">
        <SectionHead eyebrow="Courses Taught" title="Curriculum in Data Science & AI" subtitle="A blend of theoretical foundations and hands-on applied learning." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COURSES.map(({ code, title, level, year, icon: Icon }) => (
            <div key={code} className="group rounded-2xl border border-border bg-card p-6 shadow-card transition-smooth hover:-translate-y-1 hover:border-primary hover:shadow-elegant">
              <div className="flex items-center justify-between">
                <div className="grid h-11 w-11 place-items-center rounded-xl gradient-primary text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-xs font-mono font-semibold text-primary">{code}</span>
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-primary/10 px-2.5 py-1 font-medium text-primary">{level}</span>
                <span className="rounded-full bg-accent/10 px-2.5 py-1 font-medium text-accent">{year}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Publications ---------- */
const PUB_TYPES = ["All", "Journal", "Conference", "Book Chapter", "Book", "Patent"];

export function Publications({ compact }: { compact?: boolean }) {
  const [q, setQ] = useState("");
  const [type, setType] = useState("All");
  const [sort, setSort] = useState<"newest" | "citations">("newest");

  let items = PUBLICATIONS.filter((p) => (type === "All" || p.type === type) && (q === "" || p.title.toLowerCase().includes(q.toLowerCase()) || p.venue.toLowerCase().includes(q.toLowerCase())));
  items = [...items].sort((a, b) => (sort === "newest" ? b.year - a.year : b.citations - a.citations));
  if (compact) items = items.slice(0, 4);

  return (
    <section id="publications" className="bg-surface">
      <div className="container-x py-20">
        <SectionHead eyebrow="Publications" title="Selected research output" subtitle="Peer-reviewed journals, conferences, books, and patents." />

        {!compact && (
          <div className="mt-10 grid gap-3 md:grid-cols-[1fr_auto_auto]">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search publications…"
                className="w-full rounded-full border border-border bg-card py-3 pl-11 pr-4 text-sm outline-none transition-smooth focus:border-primary"
              />
            </div>
            <select value={type} onChange={(e) => setType(e.target.value)} className="rounded-full border border-border bg-card px-4 py-3 text-sm">
              {PUB_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
            <select value={sort} onChange={(e) => setSort(e.target.value as "newest" | "citations")} className="rounded-full border border-border bg-card px-4 py-3 text-sm">
              <option value="newest">Sort: Newest</option>
              <option value="citations">Sort: Citations</option>
            </select>
          </div>
        )}

        <div className="mt-8 space-y-4">
          {items.map((p) => (
            <article key={p.title} className="group rounded-2xl border border-border bg-card p-6 shadow-card transition-smooth hover:border-primary hover:shadow-elegant">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">{p.type}</span>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{p.year}</span>
                  <span className="inline-flex items-center gap-1"><BookOpen className="h-3 w-3" /> {p.citations} citations</span>
                </div>
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold leading-snug">{p.title}</h3>
              <p className="mt-1 text-sm text-foreground/80"><em>{p.venue}</em></p>
              <p className="mt-1 text-xs text-muted-foreground">{p.authors}</p>
              <a href={p.doi} className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-accent">
                View DOI <ExternalLink className="h-3 w-3" />
              </a>
            </article>
          ))}
          {items.length === 0 && <p className="text-center text-sm text-muted-foreground">No publications match your filters.</p>}
        </div>

        {compact && (
          <div className="mt-8 text-center">
            <Link to="/publications" className="inline-flex items-center gap-2 rounded-full gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:scale-105">
              View All Publications <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------- Research Projects ---------- */
export function ResearchProjects() {
  return (
    <section className="bg-background">
      <div className="container-x py-20">
        <SectionHead eyebrow="Research Projects" title="Funded and ongoing projects" />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {PROJECTS.map((p) => (
            <article key={p.title} className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-card transition-smooth hover:-translate-y-1 hover:border-primary hover:shadow-elegant">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${p.status === "Ongoing" ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : "bg-muted text-foreground/70"}`}>
                  {p.status}
                </span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{p.desc}</p>
              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-border pt-4 text-xs">
                <div><div className="text-muted-foreground">Funding</div><div className="font-semibold text-foreground">{p.agency}</div></div>
                <div><div className="text-muted-foreground">Role</div><div className="font-semibold text-foreground">{p.role}</div></div>
                <div className="col-span-2"><div className="text-muted-foreground">Duration</div><div className="font-semibold text-foreground">{p.duration}</div></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Student Guidance Stats ---------- */
export function StudentGuidance() {
  const { ref, run } = useInView<HTMLDivElement>();
  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="absolute inset-0 gradient-primary" />
      <div className="absolute inset-0 gradient-mesh opacity-40" />
      <div className="container-x relative py-20 text-primary-foreground">
        <SectionHead eyebrow="Student Guidance" title="Mentorship at the heart of teaching" light />
        <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-4">
          {STUDENT_STATS.map((s) => (
            <div key={s.label} className="rounded-2xl border border-white/15 bg-white/5 p-6 text-center backdrop-blur">
              <Counter value={s.value} suffix={s.suffix} run={run} />
              <div className="mt-1 text-sm text-white/80">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Workshops & FDP Timeline ---------- */
export function Workshops() {
  return (
    <section className="bg-background">
      <div className="container-x py-20">
        <SectionHead eyebrow="Workshops & FDP" title="Knowledge sharing across the academic community" />
        <div className="mt-12 space-y-4">
          {EVENTS.map((e) => (
            <div key={e.title} className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 shadow-card transition-smooth hover:border-primary md:flex-row md:items-center">
              <div className="md:w-40 shrink-0">
                <div className="inline-flex rounded-full gradient-primary px-3 py-1 text-xs font-bold text-primary-foreground">{e.type}</div>
                <p className="mt-2 text-xs text-muted-foreground">{e.date}</p>
              </div>
              <div className="flex-1">
                <h3 className="font-display text-lg font-semibold">{e.title}</h3>
                <p className="text-sm text-foreground/80">{e.venue}</p>
              </div>
              <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">{e.role}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Awards ---------- */
export function Awards() {
  return (
    <section className="bg-surface">
      <div className="container-x py-20">
        <SectionHead eyebrow="Awards & Achievements" title="Recognition and professional memberships" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AWARDS.map(({ icon: Icon, title, from, year }) => (
            <div key={title} className="group rounded-2xl border border-border bg-card p-6 shadow-card transition-smooth hover:-translate-y-1 hover:border-primary hover:shadow-elegant">
              <div className="grid h-12 w-12 place-items-center rounded-xl gradient-primary text-primary-foreground transition-smooth group-hover:scale-110">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-base font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-foreground/80">{from}</p>
              <p className="mt-1 text-xs text-muted-foreground">{year}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Gallery ---------- */
const GALLERY_ITEMS = [
  { cat: "Conference", title: "International AI Conference 2024", h: 280 },
  { cat: "Workshop", title: "Hands-on ML Workshop", h: 380 },
  { cat: "Classroom", title: "Data Science Lecture", h: 240 },
  { cat: "Research", title: "Lab Meeting", h: 320 },
  { cat: "Guest Lecture", title: "Industry Talk on Deep Learning", h: 280 },
  { cat: "Institutional", title: "Faculty Development Program", h: 360 },
  { cat: "Conference", title: "Paper Presentation", h: 260 },
  { cat: "Workshop", title: "Python for Data Science", h: 320 },
];
export function Gallery() {
  return (
    <section className="bg-background">
      <div className="container-x py-20">
        <SectionHead eyebrow="Gallery" title="Moments from academic life" />
        <div className="mt-12 columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
          {GALLERY_ITEMS.map((g, i) => (
            <div key={i} className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-smooth hover:shadow-elegant">
              <div
                className="flex items-end gradient-primary p-5 text-primary-foreground"
                style={{ height: g.h }}
              >
                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-white/80">{g.cat}</div>
                  <div className="mt-1 font-display text-sm font-semibold">{g.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground">Photo placeholders — upload images to populate this gallery.</p>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-surface">
      <div className="container-x py-20">
        <SectionHead eyebrow="FAQ" title="Frequently asked questions" />
        <div className="mx-auto mt-10 max-w-3xl space-y-3">
          {FAQ_ACADEMIC.map((f, i) => (
            <div key={f.q} className="overflow-hidden rounded-2xl border border-border bg-card">
              <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold">
                <span>{f.q}</span>
                <span className={`text-primary transition-transform ${open === i ? "rotate-45" : ""}`}>+</span>
              </button>
              {open === i && <div className="border-t border-border p-5 text-sm text-muted-foreground">{f.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Contact CTA Band ---------- */
export function ContactBand() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 gradient-primary" />
      <div className="container-x relative flex flex-col items-center justify-between gap-6 py-14 text-center text-primary-foreground md:flex-row md:text-left">
        <div>
          <h3 className="font-display text-2xl font-bold md:text-3xl">Let's collaborate on research or teaching</h3>
          <p className="mt-2 text-primary-foreground/80">Open to academic collaborations, invited talks, and student mentorship.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/contact" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary hover:scale-105">
            Contact Me
          </Link>
          <a href={`mailto:${PROFILE.email}`} className="rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold backdrop-blur hover:bg-white/20">
            <Mail className="mr-2 inline h-4 w-4" /> {PROFILE.emailDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- Section Head ---------- */
export function SectionHead({ eyebrow, title, subtitle, light }: { eyebrow?: string; title: string; subtitle?: string; light?: boolean }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow && <p className={`text-xs font-semibold uppercase tracking-[0.25em] ${light ? "text-white/80" : "text-primary"}`}>{eyebrow}</p>}
      <h2 className={`mt-3 font-display text-3xl font-bold md:text-4xl ${light ? "text-white" : "text-foreground"}`}>{title}</h2>
      {subtitle && <p className={`mt-3 ${light ? "text-white/75" : "text-muted-foreground"}`}>{subtitle}</p>}
    </div>
  );
}

/* ---------- Contact Form ---------- */
export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "ok">("idle");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const onChange = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Subject: ${form.subject}\nFrom: ${form.name} <${form.email}>\n\n${form.message}`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(form.subject || "Inquiry from website")}&body=${encodeURIComponent(body)}`;
    setStatus("ok");
  };

  return (
    <form onSubmit={submit} className="grid gap-4 rounded-2xl border border-border bg-card p-6 shadow-card md:p-8">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm">
          <span className="mb-1 block font-medium">Full Name</span>
          <input required value={form.name} onChange={onChange("name")} className="w-full rounded-lg border border-border bg-background px-4 py-2.5 outline-none focus:border-primary" />
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium">Email</span>
          <input required type="email" value={form.email} onChange={onChange("email")} className="w-full rounded-lg border border-border bg-background px-4 py-2.5 outline-none focus:border-primary" />
        </label>
      </div>
      <label className="text-sm">
        <span className="mb-1 block font-medium">Subject</span>
        <input required value={form.subject} onChange={onChange("subject")} className="w-full rounded-lg border border-border bg-background px-4 py-2.5 outline-none focus:border-primary" />
      </label>
      <label className="text-sm">
        <span className="mb-1 block font-medium">Message</span>
        <textarea required rows={5} value={form.message} onChange={onChange("message")} className="w-full rounded-lg border border-border bg-background px-4 py-2.5 outline-none focus:border-primary" />
      </label>
      <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-smooth hover:scale-[1.02]">
        Send Message <ArrowRight className="h-4 w-4" />
      </button>
      {status === "ok" && <p className="text-sm text-emerald-600">Opening your email client…</p>}
    </form>
  );
}

export function ContactInfo() {
  return (
    <div className="grid gap-4">
      <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl gradient-primary text-primary-foreground"><Mail className="h-5 w-5" /></div>
          <div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Email</div>
            <a href={`mailto:${PROFILE.email}`} className="font-semibold text-foreground break-all">{PROFILE.emailDisplay}</a>
          </div>
        </div>
      </div>
      <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl gradient-primary text-primary-foreground"><MapPin className="h-5 w-5" /></div>
          <div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Office</div>
            <div className="font-semibold text-foreground">{PROFILE.institution}</div>
            <div className="text-xs text-muted-foreground">{PROFILE.department}</div>
          </div>
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
        <div className="aspect-video bg-muted">
          <iframe
            title="JSPM University Pune"
            src="https://www.google.com/maps?q=JSPM+University+Pune&output=embed"
            className="h-full w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
