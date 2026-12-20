import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Facebook } from "lucide-react";
import { Preloader } from "@/components/mmc/Preloader";
import { SiteHeader } from "@/components/mmc/SiteHeader";
import { Reveal, StatCounter } from "@/components/mmc/motion-parts";
import { Lightbox, useLightbox, type LightboxImage } from "@/components/mmc/Lightbox";
import { ChevronMark, ChevronIcon } from "@/components/mmc/Chevron";
import { IMG, CASE_STUDIES, GALLERY } from "@/lib/mmc-images";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      // TODO: once this is deployed to your real domain, replace with an absolute URL,
      // e.g. "https://www.mmcprojects.co.za" + IMG.hero, since some social platforms
      // require a fully-qualified image URL rather than a relative path.
      { property: "og:image", content: IMG.hero },
      { name: "twitter:image", content: IMG.hero },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "MMC Projects",
          alternateName: "M M C Projects",
          description:
            "Durban-based civil, infrastructure and building contractor. Earthworks, roads, stormwater, retaining walls and construction across KwaZulu-Natal.",
          address: {
            "@type": "PostalAddress",
            streetAddress: "30 Hendon Road",
            addressLocality: "Durban North",
            addressRegion: "KwaZulu-Natal",
            postalCode: "4051",
            addressCountry: "ZA",
          },
          areaServed: "Durban and greater eThekwini, KwaZulu-Natal",
          identifier: "2019/130758/07",
          sameAs: ["https://facebook.com/MMCProjectsZA"],
        }),
      },
    ],
  }),
});

const CIVIL_SERVICES = [
  { title: "Bulk Earthworks & Excavation", desc: "Site strip, cut-to-fill, deep excavation and platform preparation." },
  { title: "Road Construction & Compaction", desc: "Sub-base, base layers, compaction and roadway forming." },
  { title: "Stormwater & Pipeline Installation", desc: "Drainage networks, sleeves and bulk pipeline works." },
  { title: "Retaining Walls & Gabions", desc: "Structural retaining and gabion construction to spec." },
];

const BUILD_SERVICES = [
  { title: "Industrial & Domestic Construction", desc: "New builds, additions and site works for industry and homes." },
  { title: "Tiling", desc: "Floor and wall tiling — precise, straight, sealed." },
  { title: "Painting", desc: "Interior and exterior painting, prep to final coat." },
  { title: "Ceilings", desc: "Suspended, bulkhead and standard ceiling installations." },
  { title: "Plumbing", desc: "Rough-in, fixtures and remedial plumbing works." },
  { title: "Bathroom Renovations", desc: "Full strip-outs to complete rebuilds and finishing." },
  { title: "Waterproofing", desc: "Roofs, balconies, wet-areas — sealed and warranted." },
];

function HomePage() {
  const lb = useLightbox();

  return (
    <div id="top" className="relative bg-background text-foreground">
      <Preloader />
      <SiteHeader />

      <Hero />
      <Stats />
      <About />
      <Services onSee={(imgs) => lb.open(imgs)} />
      <Projects onOpen={(imgs, i) => lb.open(imgs, i)} />
      <Gallery onOpen={(i) => lb.open(GALLERY.map(g => ({ ...g })), i)} />
      <Contact />
      <Footer />

      <Lightbox images={lb.images} idx={lb.idx} setIdx={lb.setIdx} close={lb.close} />
    </div>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      <img
        src={IMG.hero}
        alt="Wide MMC Projects site photograph — civil infrastructure works in progress in Durban"
        className="absolute inset-0 w-full h-full object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/85 via-navy-deep/60 to-navy-deep/95" />
      {/* chevron overlay accent */}
      <svg className="absolute -right-24 top-1/4 w-[60vw] max-w-[720px] opacity-[0.06]" viewBox="0 0 120 136" aria-hidden>
        <polygon points="60,0 120,34 120,40 60,6 0,40 0,34" fill="#fff" />
        <polygon points="60,48 120,82 120,88 60,54 0,88 0,82" fill="#fff" />
        <polygon points="60,96 120,130 120,136 60,102 0,136 0,130" fill="#fff" />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 min-h-screen flex flex-col justify-center pt-24 pb-16">
        <Reveal delay={0.1}>
          <div className="flex items-center gap-3 mb-6">
            <span className="h-[2px] w-10 bg-orange" />
            <span className="text-orange text-xs font-bold tracking-[0.35em] uppercase">Est. 2019 · Durban, KZN</span>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <h1 className="font-display text-concrete text-5xl sm:text-7xl lg:text-8xl max-w-5xl">
            Building Durban's <span className="text-orange">Infrastructure</span> — From the Ground Up.
          </h1>
        </Reveal>

        <Reveal delay={0.35}>
          <p className="mt-6 max-w-2xl text-lg sm:text-xl text-concrete/85 leading-relaxed">
            Civil works, roads, stormwater and construction — delivered by a Durban-based team you can trust,
            across two divisions: heavy civil infrastructure and building &amp; finishing trades.
          </p>
        </Reveal>

        <Reveal delay={0.5}>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="group relative inline-flex items-center gap-3 chevron-clip-r bg-orange px-8 py-4 font-display text-navy-deep uppercase tracking-wider text-sm hover:bg-orange-bright transition-colors"
            >
              Request a Quote
              <ChevronIcon className="w-4 h-2 -rotate-90 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-3 chevron-clip-r border-2 border-concrete/40 hover:border-orange px-8 py-4 font-display text-concrete uppercase tracking-wider text-sm hover:text-orange transition-colors"
            >
              View Our Projects
            </a>
          </div>
        </Reveal>

        <a
          href="#stats"
          aria-label="Scroll down"
          className="absolute left-1/2 -translate-x-1/2 bottom-8 flex flex-col items-center gap-2 text-concrete/60 hover:text-orange transition-colors"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <ChevronIcon className="w-6 h-3 animate-chev-bounce" />
        </a>
      </div>
    </section>
  );
}

/* ---------- STATS ---------- */
function Stats() {
  return (
    <section id="stats" className="relative bg-navy-deep py-16 sm:py-20 section-cut-top -mt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-10">
        <StatCounter value={new Date().getFullYear() - 2019} suffix="+" label="Years active" />
        <StatCounter value={5} suffix="+" label="Flagship projects" />
        <StatCounter value={2} label="Service divisions" />
        <div className="text-center sm:text-left">
          <div className="font-display text-xl sm:text-2xl text-concrete leading-tight">
            Reg. <span className="text-orange">2019/130758/07</span>
          </div>
          <div className="mt-2 text-xs uppercase tracking-[0.2em] text-concrete/60 font-semibold">
            Registered in the Republic of South Africa
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- ABOUT ---------- */
function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-blueprint opacity-40 pointer-events-none" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
        <Reveal className="lg:col-span-7 relative" delay={0.1}>
          <div className="relative">
            <img
              src={IMG.aboutMain}
              alt="MMC Projects team on-site during civil works in Durban"
              className="w-full h-auto object-cover chevron-clip-r shadow-[0_30px_60px_-20px_rgba(15,58,104,0.4)]"
              loading="lazy"
            />
            <img
              src={IMG.aboutSignage}
              alt="MMC Projects branded on-site signage"
              className="hidden sm:block absolute -bottom-10 -right-6 w-56 h-40 object-cover chevron-clip border-4 border-concrete shadow-xl"
              loading="lazy"
            />
          </div>
        </Reveal>

        <div className="lg:col-span-5">
          <Reveal delay={0.15}>
            <div className="flex items-center gap-3 mb-4">
              <ChevronMark className="w-8" />
              <span className="text-orange text-xs font-bold tracking-[0.35em] uppercase">About MMC</span>
            </div>
          </Reveal>
          <Reveal delay={0.25}>
            <h2 className="text-4xl sm:text-5xl text-navy-deep max-w-md">
              A Durban team that builds what the city runs on.
            </h2>
          </Reveal>
          <Reveal delay={0.35}>
            <p className="mt-6 text-lg text-foreground/80 leading-relaxed">
              MMC Projects is a construction and project management company based at
              30 Hendon Road, Durban North. Registered in 2019, we deliver work across two
              divisions — heavy civil &amp; infrastructure, and building &amp; finishing trades —
              for both industrial and domestic clients, primarily across greater eThekwini,
              with projects completed further afield.
            </p>
          </Reveal>

          <Reveal delay={0.45}>
            <dl className="mt-8 grid grid-cols-2 gap-6">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.25em] text-steel font-bold">Registration</dt>
                <dd className="mt-1 font-display text-navy-deep text-lg">2019/130758/07</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.25em] text-steel font-bold">Head Office</dt>
                <dd className="mt-1 font-display text-navy-deep text-lg">Durban North, KZN</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.25em] text-steel font-bold">Divisions</dt>
                <dd className="mt-1 font-display text-navy-deep text-lg">Civil · Building</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.25em] text-steel font-bold">Clients</dt>
                <dd className="mt-1 font-display text-navy-deep text-lg">Industrial · Domestic</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- SERVICES ---------- */
function Services({ onSee }: { onSee: (imgs: LightboxImage[]) => void }) {
  return (
    <section id="services" className="relative bg-navy-deep py-24 sm:py-32 section-cut-both overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[2px] w-10 bg-orange" />
            <span className="text-orange text-xs font-bold tracking-[0.35em] uppercase">What We Do</span>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="text-4xl sm:text-6xl text-concrete max-w-3xl">
            Two divisions. One accountable team.
          </h2>
        </Reveal>

        <div className="mt-16 grid lg:grid-cols-2 gap-10 lg:gap-14">
          <TrackColumn
            eyebrow="Track A · Civil & Infrastructure"
            accent="orange"
            services={CIVIL_SERVICES}
            onSee={() =>
              onSee(
                CASE_STUDIES.filter((c) => ["cs1", "cs2", "cs3"].includes(c.id))
                  .flatMap((c) => c.images),
              )
            }
          />
          <TrackColumn
            eyebrow="Track B · Construction & Finishing"
            accent="concrete"
            services={BUILD_SERVICES}
            onSee={() =>
              onSee(CASE_STUDIES.filter((c) => ["cs4", "cs5"].includes(c.id)).flatMap((c) => c.images))
            }
          />
        </div>
      </div>
    </section>
  );
}

function TrackColumn({
  eyebrow,
  services,
  accent,
  onSee,
}: {
  eyebrow: string;
  services: { title: string; desc: string }[];
  accent: "orange" | "concrete";
  onSee: () => void;
}) {
  const isOrange = accent === "orange";
  return (
    <Reveal className="relative">
      <div
        className={[
          "p-6 sm:p-10",
          isOrange
            ? "bg-orange text-navy-deep"
            : "bg-concrete text-navy-deep",
          "chevron-clip-r",
        ].join(" ")}
      >
        <div className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-75">{eyebrow}</div>
        <ul className="mt-6 divide-y divide-navy-deep/15">
          {services.map((s, i) => (
            <li key={s.title} className="group py-4 flex items-start gap-4 cursor-default">
              <span className="mt-1 font-mono text-xs opacity-60">
                0{i + 1}
              </span>
              <div className="flex-1 min-w-0">
                <h3 className="font-display text-xl sm:text-2xl tracking-wide">{s.title}</h3>
                <p className="text-sm text-navy-deep/75 mt-1">{s.desc}</p>
              </div>
              <ChevronIcon className="mt-2 w-4 h-2 -rotate-90 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={onSee}
          className="mt-6 inline-flex items-center gap-2 text-xs font-bold tracking-[0.25em] uppercase underline underline-offset-4 decoration-2 hover:text-navy transition-colors"
        >
          See related projects <ChevronIcon className="w-3 h-1.5 -rotate-90" />
        </button>
      </div>
    </Reveal>
  );
}

/* ---------- PROJECTS ---------- */
function Projects({ onOpen }: { onOpen: (imgs: LightboxImage[], startIdx: number) => void }) {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[2px] w-10 bg-orange" />
            <span className="text-orange text-xs font-bold tracking-[0.35em] uppercase">Case Studies</span>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="text-4xl sm:text-6xl text-navy-deep max-w-4xl">
            Real sites. Real plant. <span className="text-orange">Real results.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-4 max-w-2xl text-foreground/70 text-lg">
            A selection of recent MMC Projects work — every image below is from a live or completed
            company job site.
          </p>
        </Reveal>
      </div>

      <div className="mt-16 space-y-24 sm:space-y-32">
        {CASE_STUDIES.map((cs, i) => (
          <CaseStudyBlock key={cs.id} cs={cs} index={i} onOpen={onOpen} />
        ))}
      </div>
    </section>
  );
}

function CaseStudyBlock({
  cs,
  index,
  onOpen,
}: {
  cs: typeof CASE_STUDIES[number];
  index: number;
  onOpen: (imgs: LightboxImage[], startIdx: number) => void;
}) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <article className="relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-6 items-end mb-8">
        <Reveal className="lg:col-span-8">
          <div className="flex items-baseline gap-4">
            <span className="font-display text-6xl sm:text-7xl text-orange/30 leading-none">{num}</span>
            <div>
              <div className="text-[10px] uppercase tracking-[0.35em] text-orange font-bold">{cs.kicker}</div>
              <h3 className="mt-1 text-3xl sm:text-5xl text-navy-deep">{cs.title}</h3>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-4">
          <p className="text-foreground/75">{cs.description}</p>
          <button
            type="button"
            onClick={() => onOpen(cs.images, 0)}
            className="mt-4 inline-flex items-center gap-2 text-xs font-bold tracking-[0.25em] uppercase text-navy-deep hover:text-orange transition-colors"
          >
            View full gallery <ChevronIcon className="w-3 h-1.5 -rotate-90" />
          </button>
        </Reveal>
      </div>

      {/* Horizontal scroll strip on mobile, staggered grid on desktop */}
      <div className="lg:hidden overflow-x-auto snap-x snap-mandatory px-4 pb-4 -mx-2 flex gap-3 no-scrollbar">
        {cs.images.map((img, i) => (
          <button
            type="button"
            key={img.src}
            onClick={() => onOpen(cs.images, i)}
            className="relative shrink-0 w-[78%] aspect-[3/4] snap-center overflow-hidden bg-navy-deep/5"
          >
            <img src={img.src} alt={img.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
          </button>
        ))}
      </div>

      <div className="hidden lg:block mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-6 auto-rows-[140px] gap-3">
          {cs.images.map((img, i) => {
            // Deterministic layout pattern
            const spans = [
              "col-span-4 row-span-3",
              "col-span-2 row-span-2",
              "col-span-2 row-span-2",
              "col-span-3 row-span-2",
              "col-span-3 row-span-2",
              "col-span-2 row-span-2",
              "col-span-4 row-span-2",
              "col-span-6 row-span-2",
            ];
            return (
              <Reveal key={img.src} delay={0.05 * i} className={spans[i % spans.length]}>
                <button
                  type="button"
                  onClick={() => onOpen(cs.images, i)}
                  className="group relative overflow-hidden bg-navy-deep/5 w-full h-full block"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-navy-deep/0 group-hover:bg-navy-deep/30 transition-colors" />
                  <div className="absolute left-3 bottom-3 right-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="chevron-clip-r bg-orange px-2.5 py-1 text-[10px] font-bold tracking-widest text-navy-deep uppercase">
                      Expand
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </article>
  );
}

/* ---------- GALLERY ---------- */
function Gallery({ onOpen }: { onOpen: (i: number) => void }) {
  return (
    <section id="gallery" className="relative bg-navy-deep py-24 sm:py-32 section-cut-both">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[2px] w-10 bg-orange" />
            <span className="text-orange text-xs font-bold tracking-[0.35em] uppercase">On-site Feed</span>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="text-4xl sm:text-6xl text-concrete max-w-3xl">Straight from the job site.</h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {GALLERY.map((g, i) => (
            <Reveal key={g.src} delay={(i % 4) * 0.06} className={i % 5 === 0 ? "row-span-2" : ""}>
              <button
                type="button"
                onClick={() => onOpen(i)}
                className={[
                  "group relative w-full overflow-hidden bg-concrete/5",
                  i % 5 === 0 ? "aspect-[3/4] h-full" : "aspect-square",
                ].join(" ")}
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[800ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-navy-deep/20 group-hover:bg-navy-deep/50 transition-colors" />
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- CONTACT ---------- */
function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    // Basic validation
    if (!fd.get("name") || !fd.get("phone") || !fd.get("service")) {
      setError("Please complete name, phone and required service.");
      return;
    }
    // TODO: wire to real endpoint (Formspree / serverless). Simulate success in-page.
    setStatus("sent");
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-blueprint opacity-30" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[2px] w-10 bg-orange" />
              <span className="text-orange text-xs font-bold tracking-[0.35em] uppercase">Get In Touch</span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-4xl sm:text-5xl text-navy-deep">
              Tell us about your <span className="text-orange">project.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 text-foreground/75 text-lg">
              Site visit, quote, or a straight technical question — send the details and the right
              person on our team will come back to you.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-8 space-y-4 text-sm">
              <ContactRow label="Head Office" value="30 Hendon Road, Durban North, 4051, KZN" />
              <ContactRow label="Registration" value="2019/130758/07" />
              <ContactRow label="Service Area" value="Durban · greater eThekwini · KwaZulu-Natal" />
              <ContactRow label="Phone" value="Coming soon — please use the form" />
              <ContactRow label="Email" value="Coming soon — please use the form" />
              <ContactRow
                label="Facebook"
                value={
                  <a
                    href="https://facebook.com/MMCProjectsZA"
                    target="_blank"
                    rel="noreferrer"
                    className="text-orange hover:underline"
                  >
                    facebook.com/MMCProjectsZA
                  </a>
                }
              />
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mt-8 chevron-clip-r overflow-hidden border border-navy-deep/10">
              <iframe
                title="MMC Projects head office map"
                loading="lazy"
                className="w-full h-64 border-0"
                src="https://www.google.com/maps?q=30+Hendon+Road,+Durban+North,+4051,+South+Africa&output=embed"
              />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="lg:col-span-7">
          {status === "sent" ? (
            <div className="chevron-clip-r bg-navy-deep text-concrete p-10 min-h-[420px] grid place-items-center text-center">
              <div>
                <ChevronMark className="w-16 mx-auto mb-6" />
                <h3 className="text-3xl text-orange">Request received.</h3>
                <p className="mt-3 text-concrete/80 max-w-md mx-auto">
                  Thank you — a member of the MMC Projects team will respond within one working day.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-6 inline-flex items-center gap-2 text-xs font-bold tracking-[0.25em] uppercase text-orange hover:text-orange-bright"
                >
                  Submit another request
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              className="chevron-clip-r bg-concrete p-6 sm:p-10 border border-navy-deep/10 shadow-[0_30px_60px_-30px_rgba(15,58,104,0.35)]"
              noValidate
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Name" name="name" required />
                <Field label="Phone" name="phone" type="tel" required />
                <Field label="Email" name="email" type="email" />
                <Field label="Suburb" name="suburb" placeholder="Durban North, Umhlanga…" />
                <div className="sm:col-span-2">
                  <label className="block text-[10px] uppercase tracking-[0.25em] font-bold text-steel mb-2">
                    Service Required
                  </label>
                  <select
                    name="service"
                    required
                    defaultValue=""
                    className="w-full bg-white border-2 border-navy-deep/15 focus:border-orange outline-none px-4 py-3 text-navy-deep transition-colors"
                  >
                    <option value="" disabled>Select a service…</option>
                    <optgroup label="Civil & Infrastructure">
                      {CIVIL_SERVICES.map((s) => <option key={s.title}>{s.title}</option>)}
                    </optgroup>
                    <optgroup label="Construction & Finishing">
                      {BUILD_SERVICES.map((s) => <option key={s.title}>{s.title}</option>)}
                    </optgroup>
                    <option>Something else / not sure</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] uppercase tracking-[0.25em] font-bold text-steel mb-2">
                    Project details
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    className="w-full bg-white border-2 border-navy-deep/15 focus:border-orange outline-none px-4 py-3 text-navy-deep transition-colors resize-none"
                    placeholder="Site location, scope, timing…"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] uppercase tracking-[0.25em] font-bold text-steel mb-2">
                    Attach site photos (optional)
                  </label>
                  <input
                    type="file"
                    name="attachment"
                    accept="image/*"
                    multiple
                    className="block w-full text-sm text-foreground/70 file:mr-4 file:py-2 file:px-4 file:border-0 file:bg-navy-deep file:text-concrete file:font-bold file:uppercase file:tracking-widest file:text-xs hover:file:bg-orange hover:file:text-navy-deep file:cursor-pointer file:transition-colors"
                  />
                </div>
              </div>

              {error && (
                <p className="mt-4 text-sm text-destructive font-medium" role="alert">{error}</p>
              )}

              <button
                type="submit"
                className="mt-8 group inline-flex items-center gap-3 chevron-clip-r bg-navy-deep hover:bg-orange px-8 py-4 font-display text-concrete hover:text-navy-deep uppercase tracking-wider text-sm transition-colors"
              >
                Send Request
                <ChevronIcon className="w-4 h-2 -rotate-90 transition-transform group-hover:translate-x-1" />
              </button>
              <p className="mt-3 text-xs text-steel">
                {/* TODO: client to supply verified phone / email; wire this form to a real endpoint before launch. */}
                Submissions are held in-page until backend delivery is connected.
              </p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

function ContactRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4 py-3 border-b border-navy-deep/10">
      <div className="w-28 shrink-0 text-[10px] uppercase tracking-[0.25em] font-bold text-steel pt-0.5">{label}</div>
      <div className="text-navy-deep font-medium">{value}</div>
    </div>
  );
}

function Field({
  label, name, type = "text", required, placeholder,
}: { label: string; name: string; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-[0.25em] font-bold text-steel mb-2">
        {label}{required && <span className="text-orange"> *</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        maxLength={200}
        className="w-full bg-white border-2 border-navy-deep/15 focus:border-orange outline-none px-4 py-3 text-navy-deep transition-colors"
      />
    </div>
  );
}

/* ---------- FOOTER ---------- */
function Footer() {
  return (
    <footer className="bg-navy-deep text-concrete/80 py-14 border-t-4 border-orange">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <img src={IMG.logo} alt="MMC Projects logo" className="w-12 h-12 rounded-sm object-cover" />
            <div>
              <div className="font-display text-concrete text-xl tracking-wider">MMC PROJECTS</div>
              <div className="text-[10px] tracking-[0.28em] text-orange font-semibold">INFRASTRUCTURE SERVICES</div>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-relaxed">
            Durban-based civil, infrastructure and building contractor. Serving industrial and
            domestic clients across greater eThekwini and KwaZulu-Natal.
          </p>
          <p className="mt-4 text-xs text-concrete/60">
            30 Hendon Road, Durban North, 4051 · Reg. 2019/130758/07
          </p>
        </div>

        <div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-orange font-bold mb-4">Sitemap</div>
          <ul className="space-y-2 text-sm">
            {[
              ["#about", "About"],
              ["#services", "Services"],
              ["#projects", "Projects"],
              ["#gallery", "Gallery"],
              ["#contact", "Contact"],
            ].map(([h, l]) => (
              <li key={h}>
                <a href={h} className="hover:text-orange transition-colors">{l}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-orange font-bold mb-4">Connect</div>
          <div className="flex items-center gap-3">
            <a
              href="https://facebook.com/MMCProjectsZA"
              target="_blank"
              rel="noreferrer"
              aria-label="MMC Projects on Facebook"
              className="grid place-items-center w-10 h-10 rounded-full border border-concrete/20 text-concrete/80 hover:border-orange hover:text-orange hover:bg-orange/10 transition-colors"
            >
              <Facebook className="w-5 h-5" strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-concrete/10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-concrete/50">
        <div>© {new Date().getFullYear()} M M C Projects. All rights reserved.</div>
        <div className="flex items-center gap-2">
          <ChevronIcon className="w-3 h-1.5 text-orange" />
          Built in Durban.
        </div>
      </div>
    </footer>
  );
}
