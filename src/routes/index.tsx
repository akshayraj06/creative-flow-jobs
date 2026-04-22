import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, Users, Zap, Check, Palette, PenTool, Camera, Video, Code, Music, Star, Quote } from "lucide-react";
import heroImg from "@/assets/hero-creativo.png";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Creativo — Find creative jobs, faster" },
      { name: "description", content: "A focused platform for designers, editors, writers and creators to discover quality work. Employers post once, hire verified creative talent." },
      { property: "og:title", content: "Creativo — Find creative jobs, faster" },
      { property: "og:description", content: "Where creative talent meets real opportunity." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-cream">
      <SiteHeader />
      <Hero />
      <Marquee />
      <BrandStrip />
      <Features />
      <FeaturedBriefs />
      <Showcase />
      <Process />
      <Testimonials />
      <Pricing />
      <CTABanner />
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Animated gradient blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 -left-32 h-[520px] w-[520px] rounded-full bg-coral/30 blur-3xl animate-blob" />
        <div className="absolute top-40 -right-24 h-[460px] w-[460px] rounded-full bg-primary/25 blur-3xl animate-blob" style={{ animationDelay: "3s" }} />
        <div className="absolute bottom-0 left-1/3 h-[380px] w-[380px] rounded-full bg-accent/60 blur-3xl animate-blob" style={{ animationDelay: "6s" }} />
        <div className="absolute inset-0 bg-grain opacity-60" />
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-24 pt-20 lg:pt-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: copy */}
          <div className="lg:col-span-6">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-ink/15 bg-paper/80 px-3 py-1 text-xs font-medium text-foreground/70 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-coral animate-pulse" />
              Issue Nº 04 — Spring Edition
            </span>
            <h1 className="mt-6 font-display font-semibold leading-[0.95] tracking-tight text-ink text-balance text-5xl sm:text-6xl lg:text-7xl">
              Find creative jobs,{" "}
              <span className="italic text-primary">faster.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-foreground/70 text-pretty">
              Creativo is the editorial home for designers, writers, editors & makers.
              A curated feed of real briefs from verified studios.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="rounded-full px-7 text-base shadow-lift">
                <Link to="/auth" search={{ mode: "signup" }}>
                  Join the studio <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-ink/20 bg-paper/60 px-7 text-base backdrop-blur">
                <Link to="/dashboard">Browse briefs</Link>
              </Button>
            </div>
            <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
              <div><div className="font-display text-2xl font-semibold text-foreground">2.4k</div><div>creatives</div></div>
              <div className="h-8 w-px bg-border" />
              <div><div className="font-display text-2xl font-semibold text-foreground">540+</div><div>open roles</div></div>
              <div className="h-8 w-px bg-border" />
              <div><div className="font-display text-2xl font-semibold text-foreground">98%</div><div>verified</div></div>
            </div>
          </div>

          {/* Right: hero image with floating cards */}
          <div className="relative lg:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-ink shadow-lift">
              <img
                src={heroImg}
                alt="Creative professional in cobalt blazer holding a sketchbook in a sunlit studio"
                width={1152}
                height={1440}
                className="h-full w-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-ink/30 via-transparent to-coral/10 mix-blend-multiply" />
              <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-paper/85 px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-ink backdrop-blur">
                <Sparkles className="h-3 w-3 text-coral" /> Spring Cover
              </div>
            </div>

            <FloatCard
              className="-left-4 top-10 w-52"
              tilt="-6deg"
              tone="paper"
              tag="Brand · Berlin"
              title="Identity Designer"
              meta="$3.2k – $5k"
              icon={Palette}
              delay="0s"
            />
            <FloatCard
              className="-right-3 bottom-12 w-52"
              tilt="6deg"
              tone="coral"
              tag="Editorial · NYC"
              title="Copywriter, Brand"
              meta="$95 / hr"
              icon={PenTool}
              delay="1.4s"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function FloatCard({
  className,
  tilt,
  tone,
  tag,
  title,
  meta,
  icon: Icon,
  delay,
}: {
  className?: string;
  tilt: string;
  tone: "paper" | "ink" | "coral";
  tag: string;
  title: string;
  meta: string;
  icon: typeof Palette;
  delay: string;
}) {
  const toneClasses =
    tone === "ink"
      ? "bg-ink text-cream"
      : tone === "coral"
      ? "bg-coral text-coral-foreground"
      : "bg-paper text-ink";
  const tagClasses =
    tone === "ink" ? "text-cream/60" : tone === "coral" ? "text-coral-foreground/80" : "text-muted-foreground";
  return (
    <div
      className={`absolute hidden md:block ${className}`}
      style={{ ["--r" as string]: tilt, animationDelay: delay }}
    >
      <div
        className={`animate-float rounded-2xl ${toneClasses} p-5 shadow-lift ring-1 ring-ink/5`}
        style={{ transform: `rotate(${tilt})` }}
      >
        <div className="flex items-center justify-between">
          <span className={`text-[10px] uppercase tracking-[0.18em] ${tagClasses}`}>{tag}</span>
          <Icon className="h-4 w-4 opacity-70" />
        </div>
        <div className="mt-3 font-display text-lg font-semibold leading-tight">{title}</div>
        <div className={`mt-1 text-xs ${tagClasses}`}>{meta}</div>
      </div>
    </div>
  );
}

function Marquee() {
  const items = [
    "Brand Design", "Editorial", "Motion", "Illustration", "Photography",
    "Web Design", "Art Direction", "Copywriting", "Type Design", "3D",
    "Video Editing", "UX Research",
  ];
  const row = [...items, ...items];
  return (
    <section className="border-y border-ink/10 bg-ink py-5 text-cream overflow-hidden">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {row.map((it, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl italic">
            {it}
            <span className="text-coral">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}

const features = [
  {
    icon: Sparkles,
    title: "Made for creatives",
    body: "Briefs you actually want to pitch on — design, motion, writing, video, illustration, web.",
  },
  {
    icon: Users,
    title: "Verified employers",
    body: "Every employer is reviewed before posting. No spam, no ghost roles, no race to the bottom.",
  },
  {
    icon: Zap,
    title: "Apply in one tap",
    body: "Your portfolio link and skills ride along automatically. Spend time creating, not copy-pasting.",
  },
];

function Features() {
  return (
    <section id="features" className="bg-cream">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-coral">§ 01 — Manifesto</span>
            <h2 className="mt-4 font-display text-5xl font-semibold tracking-tight md:text-6xl text-balance">
              A platform that <span className="italic">respects</span> your craft.
            </h2>
          </div>
          <p className="md:col-span-5 text-base leading-relaxed text-foreground/70 text-pretty md:pl-8 md:border-l md:border-ink/10">
            We built Creativo because creative work deserves better than another generic job board.
          </p>
        </div>
        <div className="mt-14 grid gap-px bg-ink/10 overflow-hidden rounded-3xl border border-ink/10 md:grid-cols-3">
          {features.map((f, i) => (
            <div key={f.title} className="group relative bg-paper p-8 transition hover:bg-cream">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                <div className="grid h-11 w-11 place-items-center rounded-full bg-ink text-cream transition group-hover:bg-coral">
                  <f.icon className="h-5 w-5" />
                </div>
              </div>
              <h3 className="mt-10 font-display text-2xl font-semibold leading-tight">{f.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground/70 text-pretty">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const showcaseRoles = [
  { icon: Palette, title: "Brand", count: "84" },
  { icon: Video, title: "Motion", count: "42" },
  { icon: PenTool, title: "Writing", count: "61" },
  { icon: Camera, title: "Photo", count: "38" },
  { icon: Code, title: "Web", count: "73" },
  { icon: Music, title: "Sound", count: "19" },
];

function Showcase() {
  return (
    <section className="bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-5xl font-semibold tracking-tight md:text-6xl text-balance max-w-2xl">
            Every discipline. <span className="italic text-coral">One feed.</span>
          </h2>
          <Link to="/dashboard" className="group inline-flex items-center gap-2 text-sm text-cream/70 hover:text-cream">
            View all categories <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-px bg-cream/10 overflow-hidden rounded-3xl md:grid-cols-3 lg:grid-cols-6">
          {showcaseRoles.map((r) => (
            <div key={r.title} className="group relative bg-ink p-8 transition hover:bg-primary">
              <r.icon className="h-7 w-7 text-coral transition group-hover:text-cream" />
              <div className="mt-10 font-display text-3xl font-semibold">{r.count}</div>
              <div className="mt-1 text-xs uppercase tracking-[0.2em] text-cream/60 group-hover:text-cream/80">{r.title}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const quotes = [
  {
    name: "Maya R.",
    role: "Brand Designer",
    body: "I've found three of my favorite clients here. The briefs are real — and the rates respect the work.",
  },
  {
    name: "Jordan K.",
    role: "Motion Director",
    body: "Finally a feed without dropshipping logos. Every post feels considered.",
  },
  {
    name: "Léa M.",
    role: "Copywriter",
    body: "Got hired for an editorial gig within a week. The application flow is the smoothest I've used.",
  },
];

function Testimonials() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-2xl">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-coral">§ 02 — Field notes</span>
          <h2 className="mt-4 font-display text-5xl font-semibold tracking-tight md:text-6xl text-balance">
            From the <span className="italic">studio.</span>
          </h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {quotes.map((q, i) => (
            <figure
              key={q.name}
              className={`relative flex flex-col rounded-3xl p-8 shadow-card ${
                i === 1 ? "bg-ink text-cream md:-translate-y-6" : "bg-paper"
              }`}
            >
              <Quote className={`h-8 w-8 ${i === 1 ? "text-coral" : "text-primary"}`} />
              <blockquote className={`mt-6 font-display text-xl leading-snug ${i === 1 ? "text-cream" : "text-ink"}`}>
                "{q.body}"
              </blockquote>
              <figcaption className={`mt-8 flex items-center justify-between border-t pt-5 ${i === 1 ? "border-cream/15" : "border-ink/10"}`}>
                <div>
                  <div className="font-display font-semibold">{q.name}</div>
                  <div className={`text-xs ${i === 1 ? "text-cream/60" : "text-muted-foreground"}`}>{q.role}</div>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className={`h-3.5 w-3.5 fill-current ${i === 1 ? "text-coral" : "text-primary"}`} />
                  ))}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

const tiers = [
  {
    name: "Free",
    price: "$0",
    sub: "Forever",
    cta: "Start free",
    features: ["Browse all jobs", "Up to 5 applications / mo", "Basic profile"],
    featured: false,
  },
  {
    name: "Pro",
    price: "$12",
    sub: "per month",
    cta: "Go Pro",
    features: ["Unlimited applications", "Saved searches & alerts", "Verified profile badge", "Priority in search"],
    featured: true,
  },
  {
    name: "Premium",
    price: "$29",
    sub: "per month",
    cta: "Go Premium",
    features: ["Everything in Pro", "Featured portfolio", "Direct messaging with employers", "Curated weekly briefs"],
    featured: false,
  },
];

function Pricing() {
  return (
    <section id="pricing" className="bg-cream">
      <div className="mx-auto max-w-7xl px-6 py-24">
      <div className="max-w-2xl">
        <span className="text-xs font-mono uppercase tracking-[0.2em] text-coral">§ 03 — Pricing</span>
        <h2 className="mt-4 font-display text-5xl font-semibold tracking-tight md:text-6xl text-balance">
          Simple, fair, <span className="italic">creative-first.</span>
        </h2>
      </div>
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {tiers.map((t) => (
          <div
            key={t.name}
            className={`relative flex flex-col rounded-3xl p-8 shadow-card ${
              t.featured ? "bg-ink text-primary-foreground" : "bg-paper"
            }`}
          >
            {t.featured && (
              <span className="absolute -top-3 left-8 rounded-full bg-coral px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-coral-foreground">
                Most popular
              </span>
            )}
            <div className="font-display text-lg">{t.name}</div>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="font-display text-5xl font-semibold">{t.price}</span>
              <span className={`text-sm ${t.featured ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                /{t.sub}
              </span>
            </div>
            <ul className={`mt-6 flex-1 space-y-3 text-sm ${t.featured ? "text-primary-foreground/85" : "text-foreground/80"}`}>
              {t.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <Check className={`mt-0.5 h-4 w-4 shrink-0 ${t.featured ? "text-coral" : "text-primary"}`} />
                  {f}
                </li>
              ))}
            </ul>
            <Button
              asChild
              className={`mt-8 rounded-full ${
                t.featured
                  ? "bg-cream text-ink hover:bg-cream/90"
                  : ""
              }`}
              variant={t.featured ? "secondary" : "default"}
            >
              <Link to="/auth" search={{ mode: "signup" }}>{t.cta}</Link>
            </Button>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
}

function BrandStrip() {
  const studios = ["LUMEN LABS", "ATELIER NORD", "MAISON&CO", "FIELD STUDIO", "ORBIT/PRESS", "KILN MEDIA", "CASA CREMA"];
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="flex flex-wrap items-center justify-between gap-6 border-y border-ink/10 py-8">
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
            Trusted by independent studios
          </span>
          <div className="flex flex-wrap items-center gap-x-10 gap-y-3">
            {studios.map((s) => (
              <span key={s} className="font-display text-lg italic text-ink/70 hover:text-ink transition">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const briefs = [
  { tag: "Brand", title: "Identity Designer for boutique winery", studio: "Maison&Co · Paris", pay: "$3.2k – $5k", icon: Palette, tone: "paper" as const },
  { tag: "Motion", title: "Senior Animator — product launch films", studio: "Lumen Labs · Remote", pay: "Full-time", icon: Video, tone: "ink" as const },
  { tag: "Editorial", title: "Copywriter for Spring brand campaign", studio: "Orbit/Press · NYC", pay: "$95 / hr", icon: PenTool, tone: "coral" as const },
  { tag: "Photo", title: "Lookbook Photographer, SS26 capsule", studio: "Atelier Nord · Lisbon", pay: "2-week gig", icon: Camera, tone: "paper" as const },
];

function FeaturedBriefs() {
  return (
    <section className="bg-paper/60 border-y border-ink/10">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-coral">§ 02 — On the wire</span>
            <h2 className="mt-4 font-display text-5xl font-semibold tracking-tight md:text-6xl text-balance">
              This week's <span className="italic">briefs.</span>
            </h2>
          </div>
          <Link to="/dashboard" className="group inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-primary">
            Open the feed <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {briefs.map((b, i) => {
            const tone =
              b.tone === "ink" ? "bg-ink text-cream" : b.tone === "coral" ? "bg-coral text-coral-foreground" : "bg-paper text-ink";
            const sub = b.tone === "ink" ? "text-cream/65" : b.tone === "coral" ? "text-coral-foreground/80" : "text-muted-foreground";
            return (
              <article key={i} className={`group flex flex-col rounded-3xl ${tone} p-6 shadow-card ring-1 ring-ink/5 transition hover:-translate-y-1`}>
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] uppercase tracking-[0.18em] ${sub}`}>{b.tag}</span>
                  <b.icon className="h-4 w-4 opacity-70" />
                </div>
                <h3 className="mt-8 font-display text-xl font-semibold leading-snug">{b.title}</h3>
                <div className={`mt-2 text-xs ${sub}`}>{b.studio}</div>
                <div className="mt-6 flex items-center justify-between border-t pt-4 text-sm" style={{ borderColor: "color-mix(in oklab, currentColor 15%, transparent)" }}>
                  <span className="font-medium">{b.pay}</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest opacity-70">Apply →</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const steps = [
  { n: "01", title: "Build your studio profile", body: "Drop in a portfolio link, your skills and rates. Two minutes, done." },
  { n: "02", title: "Get matched to real briefs", body: "We surface curated, verified roles in your craft — no spam, no ghost listings." },
  { n: "03", title: "Apply in one tap", body: "Your portfolio rides along automatically. Spend time creating, not copy-pasting." },
];

function Process() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-coral">§ 03 — How it works</span>
            <h2 className="mt-4 font-display text-5xl font-semibold tracking-tight md:text-6xl text-balance">
              From profile to <span className="italic">paid.</span>
            </h2>
          </div>
          <p className="md:col-span-5 text-base leading-relaxed text-foreground/70 text-pretty md:pl-8 md:border-l md:border-ink/10">
            Three steps between you and your next favorite client. No middlemen, no take rates, no algorithm games.
          </p>
        </div>
        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="relative rounded-3xl bg-paper p-8 shadow-card">
              <div className="font-display text-7xl font-semibold leading-none text-coral/30">{s.n}</div>
              <h3 className="mt-6 font-display text-2xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground/70 text-pretty">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function CTABanner() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-24">
      <div className="relative overflow-hidden rounded-[2rem] bg-ink p-10 text-cream shadow-lift md:p-16">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-coral/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-primary/40 blur-3xl" />
        <div className="relative grid items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-8">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-coral">Ready when you are</span>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-6xl text-balance">
              Your next <span className="italic">brief</span> is waiting.
            </h2>
            <p className="mt-4 max-w-lg text-cream/70">
              Join 2,400+ designers, writers, editors and makers shipping work they're proud of.
            </p>
          </div>
          <div className="md:col-span-4 flex flex-wrap gap-3 md:justify-end">
            <Button asChild size="lg" className="rounded-full bg-coral px-7 text-base text-coral-foreground hover:bg-coral/90">
              <Link to="/auth" search={{ mode: "signup" }}>
                Join the studio <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full border-cream/30 bg-transparent px-7 text-base text-cream hover:bg-cream/10 hover:text-cream">
              <Link to="/dashboard">Browse briefs</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60 bg-paper/40">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-10 md:flex-row">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-primary text-primary-foreground font-display text-sm font-bold">C</span>
          <span className="font-display text-base font-semibold">Creativo</span>
          <span className="text-xs text-muted-foreground">© {new Date().getFullYear()}</span>
        </div>
        <nav className="flex items-center gap-6 text-sm text-muted-foreground">
          <Link to="/" hash="features" className="hover:text-foreground">Features</Link>
          <Link to="/" hash="pricing" className="hover:text-foreground">Pricing</Link>
          <Link to="/auth" className="hover:text-foreground">Log in</Link>
        </nav>
      </div>
    </footer>
  );
}
