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
      <Features />
      <Showcase />
      <Testimonials />
      <Pricing />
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
        {/* Editorial top headline */}
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-ink/15 bg-paper/80 px-3 py-1 text-xs font-medium text-foreground/70 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-coral animate-pulse" />
              Issue Nº 04 — Spring Edition
            </span>
            <h1 className="mt-6 font-display font-semibold leading-[0.92] tracking-tight text-ink text-balance text-[18vw] sm:text-[14vw] lg:text-[10.5rem]">
              Make<span className="text-coral">.</span>
              <br />
              <span className="italic">Don't</span> wait<span className="text-primary">.</span>
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-md text-lg text-foreground/70 text-pretty">
              Creativo is the editorial home for designers, writers, editors & makers.
              A curated feed of real briefs from verified studios. No noise. No race to the bottom.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="rounded-full px-7 text-base shadow-lift">
                <Link to="/auth" search={{ mode: "signup" }}>
                  Join the studio <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-ink/20 bg-paper/60 px-7 text-base backdrop-blur">
                <Link to="/dashboard">Browse briefs</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* 3D floating card scene */}
        <div className="relative mt-20 h-[420px] sm:h-[480px]" aria-hidden="true">
          <div className="absolute inset-0 grid place-items-center">
            {/* Spinning ring */}
            <div className="absolute h-[520px] w-[520px] rounded-full border border-dashed border-ink/15 animate-spin-slow" />
            <div className="absolute h-[360px] w-[360px] rounded-full border border-ink/10 animate-spin-slow" style={{ animationDirection: "reverse", animationDuration: "45s" }} />

            {/* Center medallion */}
            <div className="relative z-10 grid h-44 w-44 place-items-center rounded-full bg-ink text-cream shadow-lift">
              <div className="text-center">
                <div className="font-display text-5xl font-semibold leading-none">540<span className="text-coral">+</span></div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.25em] text-cream/60">open briefs</div>
              </div>
            </div>
          </div>

          {/* Floating cards in 3D space */}
          <FloatCard
            className="left-[2%] top-4 w-56"
            tilt="-8deg"
            tone="paper"
            tag="Brand · Berlin"
            title="Identity Designer"
            meta="$3.2k – $5k"
            icon={Palette}
            delay="0s"
          />
          <FloatCard
            className="right-[4%] top-12 w-52"
            tilt="9deg"
            tone="ink"
            tag="Motion · Remote"
            title="Senior Animator"
            meta="Full-time"
            icon={Video}
            delay="1.2s"
          />
          <FloatCard
            className="left-[6%] bottom-2 w-52"
            tilt="6deg"
            tone="coral"
            tag="Editorial · NYC"
            title="Copywriter, Brand"
            meta="$95 / hr"
            icon={PenTool}
            delay="2.4s"
          />
          <FloatCard
            className="right-[2%] bottom-6 w-56"
            tilt="-7deg"
            tone="paper"
            tag="Photo · Lisbon"
            title="Lookbook Photographer"
            meta="2-week gig"
            icon={Camera}
            delay="0.6s"
          />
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
        <div className="grid items-end gap-6 md:grid-cols-2">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-coral">§ 01 — Manifesto</span>
            <h2 className="mt-4 font-display text-5xl font-semibold tracking-tight md:text-6xl text-balance">
              A platform that <span className="italic">respects</span> your craft.
            </h2>
          </div>
          <p className="text-base text-foreground/70 md:text-right md:max-w-sm md:ml-auto">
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
