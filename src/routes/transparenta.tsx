import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero, Section } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { VideoFeature } from "@/components/site/VideoFeature";
import { reportCover, reportIntro } from "@/data/report2025";
import { report2026Cover, report2026Intro } from "@/data/report2026";
import { LegalEntityDetails, LegalStatement } from "@/components/site/LegalEntity";

export const Route = createFileRoute("/transparenta")({
  head: () => ({
    meta: [
      { title: "Transparență — Rapoarte de activitate | Experience for All" },
      {
        name: "description",
        content:
          "Rapoartele de activitate 2025 și 2026, filmul programului Experience for All și datele legale ale ASOCIAȚIEI CENTRUL DE EDUCAȚIE NONFORMALĂ KOLOS SZABO.",
      },
      { property: "og:title", content: "Transparență — Experience for All" },
      {
        property: "og:description",
        content: "Rapoartele de activitate 2025 și 2026 și filmul programului Experience for All.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/transparenta" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/transparenta" }],
  }),
  component: TransparencyPage,
});

const reports = [
  {
    to: "/raport-de-activitate-2025",
    title: "Raport de activitate 2025",
    cta: "Citește raportul 2025",
    text: reportIntro[0] ?? "",
    image: reportCover ?? report2026Cover,
  },
  {
    to: "/raport-de-activitate-2026",
    title: "Raport de activitate 2026",
    cta: "Citește raportul 2026",
    text: report2026Intro.paragraphs[0] ?? "",
    image: report2026Cover,
  },
] as const;

function TransparencyPage() {
  return (
    <>
      <PageHero eyebrow="Transparență" title="Rapoarte de activitate și film" />

      <Section>
        <Reveal>
          <p className="text-eyebrow text-primary">01 · Rapoarte</p>
          <h2 className="display-lg mt-4">Rapoarte de activitate</h2>
        </Reveal>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {reports.map((r, i) => (
            <Reveal key={r.to} delay={i * 100} className="surface-card flex flex-col overflow-hidden">
              <img
                src={r.image.src}
                alt={r.image.alt}
                width={1280}
                height={720}
                loading="lazy"
                className="aspect-16/9 w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-2xl font-bold md:text-3xl">{r.title}</h3>
                <p className="mt-4 flex-1 leading-relaxed text-muted-foreground">{r.text}</p>
                <div className="mt-6">
                  <Button asChild size="lg">
                    <Link to={r.to}>
                      {r.cta} <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <VideoFeature eyebrow="02 · Film" tone="muted" autoplay />

      <Section>
        <Reveal className="mx-auto max-w-3xl">
          <p className="text-eyebrow text-primary">Date legale</p>
          <h2 className="display-md mt-4">Asociația care operează proiectul</h2>
          <LegalStatement className="mt-4 text-lg leading-relaxed text-muted-foreground" />
          <div className="surface-card mt-8 p-7">
            <LegalEntityDetails showIban className="sm:grid-cols-2" />
          </div>
        </Reveal>
      </Section>
    </>
  );
}
