import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";

import headshot from "@/assets/harsh-headshot.jpg.asset.json";
import resume from "@/assets/harsh-resume.pdf.asset.json";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  education,
  experience,
  leadership,
  profile,
  projects,
  skills,
} from "@/lib/profile";

const TITLE = "Harsh — Data Analyst | Power BI, Tableau, SQL, Python";
const DESCRIPTION =
  "Data analyst with 2+ years of experience and an MSc in Data Science. Power BI and Tableau dashboards, KPI reporting, SQL and Python.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  { href: "#intro", label: "Intro" },
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

function Index() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Intro />
        <About />
        <Work />
        <Contact />
      </main>
      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-6 text-sm text-muted-foreground sm:px-8">
          <span>© {new Date().getFullYear()} Harsh</span>
          <span className="font-mono text-xs">Data Analyst</span>
        </div>
      </footer>
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#intro" className="flex items-center gap-2.5" aria-label="Harsh, back to top">
          <span className="grid size-8 place-items-center rounded-lg bg-highlight font-display text-base font-extrabold text-highlight-foreground">
            H
          </span>
          <span className="font-display text-lg font-bold">Harsh</span>
        </a>
        <nav aria-label="Sections" className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild className="rounded-full">
            <a href="#contact">Get in touch</a>
          </Button>
        </div>
      </div>
    </header>
  );
}

function Intro() {
  return (
    <section id="intro" className="mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-8 sm:pt-20 sm:pb-24">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
        <div className="animate-rise">
          <p className="inline-flex items-center gap-2 rounded-full border bg-card px-3.5 py-1.5 font-mono text-xs font-medium tracking-wide uppercase">
            <span className="size-2 rounded-full bg-primary" />
            {profile.role} · {profile.experience}
          </p>
          <h1 className="mt-6 text-5xl leading-[1.02] font-extrabold text-balance sm:text-6xl lg:text-7xl">
            I turn raw data into{" "}
            <span className="rounded-xl bg-highlight box-decoration-clone px-2 text-highlight-foreground">
              decisions
            </span>{" "}
            people act on.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            I'm Harsh, a data analyst with 2+ years of experience and a Master's in Data Science. I
            build Power BI and Tableau
            dashboards, write the SQL and Python behind them, and document the numbers so teams can
            trust them.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full">
              <a href="#work">
                See my work <ArrowDown className="size-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full">
              <a href={resume.url} download="Harsh-Resume.pdf">
                <Download className="size-4" /> Download resume
              </a>
            </Button>
          </div>
        </div>

        <div className="animate-rise relative mx-auto w-full max-w-xs [animation-delay:120ms] lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] bg-primary"
          />
          <img
            src={headshot.url}
            alt="Portrait of Harsh"
            width={880}
            height={1026}
            fetchPriority="high"
            className="relative aspect-[4/5] w-full rounded-[2rem] border-2 border-foreground object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ index, title, intro }: { index: string; title: string; intro: string }) {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-sm font-bold text-primary">{index}</p>
      <h2 className="mt-2 text-4xl font-extrabold sm:text-5xl">{title}</h2>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{intro}</p>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="border-y bg-muted/60">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <SectionHeading
          index="02 / About"
          title="Analyst first, builder second."
          intro="2+ years across analyst, reporting and BI roles. I care about two things: numbers that are right, and reports people actually use."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div className="space-y-5 leading-relaxed">
            <p>
              I work with large datasets to find what matters, then build the reports and dashboards
              that keep an eye on it. SQL and Python are my everyday tools for cleaning, validating
              and automating.
            </p>
            <p>
              I also write things down: data mapping specifications, business rules and metric
              definitions, so the next person knows exactly where a number comes from.
            </p>

            <div className="pt-4">
              <h3 className="text-xl font-bold">Education</h3>
              <ul className="mt-4 space-y-3">
                {education.map((item) => (
                  <li key={item.school} className="rounded-2xl border bg-card p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <p className="font-semibold">{item.degree}</p>
                      <p className="font-mono text-xs text-muted-foreground">{item.period}</p>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{item.school}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold">Toolkit</h3>
            <div className="mt-4 space-y-5">
              {skills.map((group) => (
                <div key={group.group}>
                  <p className="font-mono text-xs font-medium tracking-wide text-muted-foreground uppercase">
                    {group.group}
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border bg-card px-3.5 py-1.5 text-sm font-medium"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <SectionHeading
        index="03 / Projects & Experience"
        title="Work you can open and inspect."
        intro="Dashboards I've shipped, each linked to its code, and the roles where I learned to ship them."
      />

      <h3 className="mt-14 text-2xl font-bold">Projects</h3>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <a
            key={project.name}
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.name}: open the GitHub repository`}
            className="group flex flex-col rounded-3xl border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary hover:shadow-lift focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <p className="font-mono text-xs text-muted-foreground">{project.date}</p>
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <ArrowUpRight className="size-4" />
              </span>
            </div>
            <h4 className="mt-3 font-display text-2xl font-bold">{project.name}</h4>
            <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{project.summary}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((tool) => (
                <li
                  key={tool}
                  className="rounded-full bg-accent px-3 py-1 font-mono text-xs font-medium text-accent-foreground"
                >
                  {tool}
                </li>
              ))}
            </ul>
            <p className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
              <Github className="size-4" /> View on GitHub
            </p>
          </a>
        ))}
      </div>
      <a
        href={profile.github}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex items-center gap-1.5 font-medium text-primary underline-offset-4 hover:underline"
      >
        More on GitHub <ArrowUpRight className="size-4" />
      </a>

      <h3 className="mt-16 text-2xl font-bold">Experience</h3>
      <ol className="mt-6 space-y-0">
        {experience.map((job) => (
          <li
            key={job.title + job.period}
            className="grid gap-x-8 gap-y-3 border-t py-8 md:grid-cols-[13rem_minmax(0,1fr)]"
          >
            <div>
              <p className="font-mono text-sm font-bold text-primary">{job.period}</p>
            </div>
            <div>
              <h4 className="font-display text-xl font-bold">{job.title}</h4>
              <p className="mt-0.5 text-muted-foreground">{job.org}</p>
              <ul className="mt-4 space-y-2.5">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-3 leading-relaxed">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 size-1.5 shrink-0 rounded-full bg-highlight"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
        <li className="grid gap-x-8 gap-y-3 border-t py-8 md:grid-cols-[13rem_minmax(0,1fr)]">
          <div>
            <p className="font-mono text-sm font-bold text-primary">{leadership.period}</p>
            <p className="mt-1 text-sm text-muted-foreground">Leadership</p>
          </div>
          <div>
            <h4 className="font-display text-xl font-bold">{leadership.title}</h4>
            <p className="mt-0.5 text-muted-foreground">{leadership.org}</p>
            <p className="mt-4 leading-relaxed">{leadership.summary}</p>
          </div>
        </li>
      </ol>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; the address stays visible to copy by hand.
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <div className="rounded-[2rem] bg-highlight p-8 text-highlight-foreground sm:p-14">
        <p className="font-mono text-sm font-bold">04 / Get in touch</p>
        <h2 className="mt-3 max-w-2xl text-4xl font-extrabold text-balance sm:text-6xl">
          Have data that needs answers? Let's talk.
        </h2>
        <p className="mt-5 max-w-xl text-lg">
          Open to data analyst, reporting and BI roles. Email is the fastest way to reach me.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex min-w-0 items-center gap-2.5 rounded-full bg-highlight-foreground px-6 py-3.5 text-base font-semibold text-highlight transition-transform hover:-translate-y-0.5"
          >
            <Mail className="size-5 shrink-0" />
            <span className="truncate">{profile.email}</span>
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-2 rounded-full border-2 border-highlight-foreground px-5 py-3 text-base font-semibold transition-colors hover:bg-highlight-foreground hover:text-highlight"
          >
            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
            {copied ? "Copied" : "Copy email"}
          </button>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={resume.url}
            download="Harsh-Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full border-2 border-highlight-foreground px-5 py-3 font-semibold transition-colors hover:bg-highlight-foreground hover:text-highlight"
          >
            <Download className="size-4" /> Resume
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-highlight-foreground px-5 py-3 font-semibold transition-colors hover:bg-highlight-foreground hover:text-highlight"
          >
            <Linkedin className="size-4" /> LinkedIn <ArrowUpRight className="size-4" />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-highlight-foreground px-5 py-3 font-semibold transition-colors hover:bg-highlight-foreground hover:text-highlight"
          >
            <Github className="size-4" /> GitHub <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
