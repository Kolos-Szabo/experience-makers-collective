import { createFileRoute } from "@tanstack/react-router";
import { ArrowUp, CalendarDays, ChevronDown, MapPin, Play } from "lucide-react";
import { Section } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";
import {
  report2026Closing,
  report2026Cover,
  report2026Entries,
  report2026Intro,
  report2026Partners,
  report2026Tagline,
  report2026Values,
  report2026Video,
  report2026Year,
  type Report2026Activity,
  type Report2026Feature,
  type ReportPhoto,
} from "@/data/report2026";

const TITLE = "Raport de activitate 2026 — Experience for All";
const DESC =
  "Cele 18 activități din 2026 ale programului Experience for All pentru copiii și adolescenții din casele familiale din Sfântu Gheorghe, Întorsura Buzăului și Bodza.";

export const Route = createFileRoute("/raport-de-activitate-2026")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/raport-de-activitate-2026" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/raport-de-activitate-2026" }],
  }),
  component: ReportPage,
});

function TocList() {
  return (
    <ol className="space-y-1 text-sm">
      {report2026Entries.map((e) =>
        e.kind === "stats" ? null : (
          <li key={e.id}>
            <a
              href={`#${e.id}`}
              className="flex gap-3 rounded-md px-2 py-1.5 text-foreground/80 hover:bg-secondary hover:text-foreground"
            >
              <span className="w-5 shrink-0 font-display font-bold text-primary">
                {e.kind === "activity" ? e.n : "★"}
              </span>
              <span className="leading-snug">
                {e.tocTitle}
                <span className="block text-xs text-muted-foreground">{e.tocDate}</span>
              </span>
            </a>
          </li>
        ),
      )}
      <li>
        <a
          href="#multumiri"
          className="flex gap-3 rounded-md px-2 py-1.5 font-semibold text-foreground hover:bg-secondary"
        >
          <span className="w-5 shrink-0" aria-hidden="true">→</span>
          Vă mulțumim!
        </a>
      </li>
    </ol>
  );
}

/** Fotografiile originale, pe rânduri de înălțime egală, fără decupare. */
function PhotoRow({ photos }: { photos: ReportPhoto[] }) {
  if (photos.length === 0) return null;
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {photos.map((p) => {
        const ratio = p.w / p.h;
        return (
          <div
            key={p.src}
            className="min-w-0 overflow-hidden rounded-xl shadow-[var(--shadow-soft)]"
            style={{
              flex: `${ratio} 1 ${ratio * 11}rem`,
              maxWidth: `min(100%, ${Math.round(p.w * 1.5)}px, ${(ratio * 26).toFixed(1)}rem)`,
              aspectRatio: `${p.w} / ${p.h}`,
            }}
          >
            <img
              src={p.src}
              alt={p.alt}
              width={p.w}
              height={p.h}
              loading="lazy"
              decoding="async"
              className="size-full object-cover"
            />
          </div>
        );
      })}
    </div>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="mt-6 flex flex-wrap gap-2">
      {tags.map((t) => (
        <li
          key={t}
          className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-secondary-foreground"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

function BackToToc() {
  return (
    <a
      href="#cuprins"
      className="mt-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary"
    >
      <ArrowUp className="size-3.5" aria-hidden="true" /> Înapoi la cuprins
    </a>
  );
}

function Activity({ a }: { a: Report2026Activity }) {
  return (
    <article>
      <div className="flex items-start gap-5">
        <span className="font-display text-5xl font-extrabold leading-none text-accent">
          {String(a.n).padStart(2, "0")}
        </span>
        <div className="min-w-0">
          <p className="text-eyebrow text-primary">{a.category}</p>
          <h2 className="mt-2 text-2xl font-bold leading-tight md:text-3xl">{a.title}</h2>
          <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-medium">
            <span className="inline-flex items-center gap-2 text-muted-foreground">
              <MapPin className="size-4 shrink-0" aria-hidden="true" />
              {a.place}
            </span>
            <span className="inline-flex items-center gap-2 text-primary">
              <CalendarDays className="size-4 shrink-0" aria-hidden="true" />
              <time>{a.date}</time>
            </span>
          </p>
        </div>
      </div>
      {a.tags && <Tags tags={a.tags} />}
      <div className="mt-8 flex max-w-3xl flex-col gap-6 sm:flex-row sm:items-start">
        {a.stat && (
          <p className="surface-card shrink-0 px-6 py-4 text-center sm:w-44">
            <span className="block font-display text-4xl font-extrabold text-primary">
              {a.stat.value}
            </span>
            <span className="text-eyebrow mt-1 block text-muted-foreground">{a.stat.label}</span>
          </p>
        )}
        <div className="space-y-5 text-base leading-relaxed text-foreground/85 md:text-lg">
          {a.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
      <PhotoRow photos={a.photos} />
      {a.quote && (
        <blockquote className="mt-8 max-w-3xl border-l-4 border-accent pl-5 font-display text-xl italic leading-snug text-foreground md:text-2xl">
          „{a.quote}”
        </blockquote>
      )}
      <BackToToc />
    </article>
  );
}

function Feature({ f }: { f: Report2026Feature }) {
  return (
    <article className="gradient-depth overflow-hidden rounded-2xl p-6 text-cream md:p-10">
      <p className="text-eyebrow text-cream/70">{f.category}</p>
      <h2 className="mt-3 text-2xl font-bold leading-tight md:text-3xl">{f.title}</h2>
      <div className="mt-6 grid gap-8 md:grid-cols-[1fr_260px] md:items-start">
        <div className="space-y-5 text-base leading-relaxed text-cream/85 md:text-lg">
          {f.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        {f.photos.map((p) => (
          <img
            key={p.src}
            src={p.src}
            alt={p.alt}
            width={p.w}
            height={p.h}
            loading="lazy"
            decoding="async"
            className="w-full max-w-xs rounded-xl object-cover"
          />
        ))}
      </div>
      <ol className="mt-8 grid gap-3 sm:grid-cols-3">
        {f.steps.map((s, i) => (
          <li key={s} className="rounded-xl border border-cream/25 px-5 py-4">
            <span className="block font-display text-3xl font-extrabold text-accent">{i + 1}</span>
            <span className="text-eyebrow mt-1 block text-cream">{s}</span>
          </li>
        ))}
      </ol>
      <p className="mt-6 font-semibold leading-relaxed text-cream">{f.note}</p>
      <a
        href="#cuprins"
        className="mt-6 inline-flex items-center gap-1.5 text-sm text-cream/75 hover:text-cream"
      >
        <ArrowUp className="size-3.5" aria-hidden="true" /> Înapoi la cuprins
      </a>
    </article>
  );
}

function StatRow({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <dl className="grid gap-3 sm:grid-cols-3">
      {stats.map((s) => (
        <div key={s.label} className="surface-card flex flex-col-reverse px-6 py-5 text-center">
          <dt className="text-eyebrow mt-1 text-muted-foreground">{s.label}</dt>
          <dd className="font-display text-4xl font-extrabold text-primary">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function ReportPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden" id="inceput">
        <img
          src={report2026Cover.src}
          alt={report2026Cover.alt}
          width={report2026Cover.w}
          height={report2026Cover.h}
          fetchPriority="high"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="image-overlay absolute inset-0" aria-hidden="true" />
        <div className="container-page relative py-24 text-cream md:py-36">
          <p className="text-eyebrow text-cream/75">Programul „Experience for All”</p>
          <h1 className="display-xl mt-5 max-w-4xl">Raport de activitate 2026</h1>
          <p className="mt-6 max-w-2xl text-lg text-cream/85">{report2026Tagline}</p>
          <p className="text-eyebrow mt-4 text-cream/75">{report2026Values.join(" • ")}</p>
          <a
            href="#cuprins"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3 text-sm font-semibold text-forest-deep hover:bg-cream/90"
          >
            Citește raportul <ChevronDown className="size-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <Section>
        <Reveal className="mx-auto max-w-3xl">
          <p className="text-eyebrow text-primary">{report2026Intro.eyebrow}</p>
          <h2 className="display-md mt-3">{report2026Intro.title}</h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-foreground/85">
            {report2026Intro.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="mt-10">
            <StatRow stats={report2026Intro.stats} />
          </div>
        </Reveal>
      </Section>

      <Section tone="muted">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-eyebrow text-primary">{report2026Partners.eyebrow}</p>
          <h2 className="display-md mt-3">{report2026Partners.title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            {report2026Partners.text}
          </p>
        </div>
        <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-2">
          {[report2026Partners.main, report2026Partners.support].map((group) => (
            <div key={group.label} className="flex flex-col overflow-hidden rounded-xl border border-border bg-white">
              <h3 className="text-eyebrow bg-primary px-5 py-3 text-primary-foreground">
                {group.label}
              </h3>
              <div className="flex min-h-64 flex-1 items-center justify-center p-8">
                <img
                  src={group.image.src}
                  alt={group.image.alt}
                  width={group.image.w}
                  height={group.image.h}
                  loading="lazy"
                  decoding="async"
                  className="h-auto max-h-96 w-auto max-w-full object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </Section>

      <section className="bg-background py-20 md:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[280px_1fr]">
          <aside id="cuprins" aria-label="Cuprins" className="scroll-mt-24">
            <details className="surface-card p-4 lg:hidden">
              <summary className="cursor-pointer font-display font-bold">
                Cuprins — 18 activități
              </summary>
              <div className="mt-4">
                <TocList />
              </div>
            </details>
            <div className="sticky top-24 hidden max-h-[calc(100vh-7rem)] overflow-y-auto lg:block">
              <p className="text-eyebrow mb-4 text-primary">Cuprins</p>
              <TocList />
            </div>
          </aside>

          <div className="min-w-0">
            <p className="text-eyebrow text-primary">Activitățile anului 2026</p>
            <ol className="mt-8 divide-y divide-border">
              {report2026Entries.map((e) => (
                <li key={e.id} id={e.id} className="scroll-mt-24 py-14 first:pt-0">
                  {e.kind === "activity" && <Activity a={e} />}
                  {e.kind === "feature" && <Feature f={e} />}
                  {e.kind === "stats" && <StatRow stats={e.stats} />}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <Section tone="muted">
        <div className="mx-auto max-w-4xl">
          <p className="text-eyebrow text-primary">{report2026Year.eyebrow}</p>
          <h2 className="display-md mt-3">{report2026Year.title}</h2>
          <img
            src={report2026Year.image.src}
            alt={report2026Year.image.alt}
            width={report2026Year.image.w}
            height={report2026Year.image.h}
            loading="lazy"
            decoding="async"
            className="mt-8 h-auto w-full rounded-xl shadow-[var(--shadow-soft)]"
          />
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-4xl">
          <p className="text-eyebrow text-primary">{report2026Video.eyebrow}</p>
          <h2 className="display-md mt-3">{report2026Video.title}</h2>
          <img
            src={report2026Video.banner.src}
            alt={report2026Video.banner.alt}
            width={report2026Video.banner.w}
            height={report2026Video.banner.h}
            loading="lazy"
            decoding="async"
            className="mt-8 h-auto w-full rounded-xl shadow-[var(--shadow-soft)]"
          />
          <div className="mt-10 grid gap-8 sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <p className="text-eyebrow text-primary">{report2026Video.kicker}</p>
              <h3 className="mt-2 text-2xl font-bold md:text-3xl">{report2026Video.subtitle}</h3>
              <p className="mt-4 max-w-md text-base leading-relaxed text-foreground/85 md:text-lg">
                {report2026Video.text}
              </p>
              <a
                href={report2026Video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
              >
                <Play className="size-4" aria-hidden="true" /> Urmărește videoclipul
              </a>
            </div>
            <a
              href={report2026Video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-48 rounded-xl border-2 border-accent bg-white p-3 sm:w-56"
            >
              <img
                src={report2026Video.qr.src}
                alt={report2026Video.qr.alt}
                width={report2026Video.qr.w}
                height={report2026Video.qr.h}
                loading="lazy"
                decoding="async"
                className="h-auto w-full"
              />
            </a>
          </div>
        </div>
      </Section>

      <section id="multumiri" className="gradient-depth scroll-mt-16 text-cream">
        <div className="container-page py-20 md:py-28">
          <Reveal className="mx-auto max-w-3xl">
            <p className="text-eyebrow text-cream/70">{report2026Closing.eyebrow}</p>
            <h2 className="display-lg mt-4">{report2026Closing.title}</h2>
            <p className="mt-8 text-lg leading-relaxed text-cream/85">{report2026Closing.text}</p>
            <div className="mt-10 grid grid-cols-3 gap-3">
              {report2026Closing.photos.map((p) => (
                <img
                  key={p.src}
                  src={p.src}
                  alt={p.alt}
                  width={p.w}
                  height={p.h}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full rounded-xl"
                />
              ))}
            </div>
            <p className="mt-10 font-display text-2xl italic text-accent">
              {report2026Closing.signoff}
            </p>
            <a
              href="#inceput"
              className="mt-10 inline-flex items-center gap-1.5 text-sm text-cream/75 hover:text-cream"
            >
              <ArrowUp className="size-3.5" aria-hidden="true" /> Înapoi la început
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
