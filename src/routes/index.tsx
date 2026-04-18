import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, Users, Zap, Check } from "lucide-react";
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
    <div className="min-h-screen">
      <SiteHeader />
      <Hero />
      <Features />
      <Pricing />
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-16 lg:grid-cols-12 lg:gap-8 lg:pt-24">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-paper px-3 py-1 text-xs font-medium text-foreground/70">
            <Sparkles className="h-3.5 w-3.5 text-coral" />
            Built for creative professionals
          </span>
          <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.02] tracking-tight text-balance md:text-7xl">
            Find creative jobs,{" "}
            <span className="italic text-primary">faster.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-foreground/70 text-pretty">
            Creativo is the focused home for designers, editors, writers and makers.
            Real opportunities. Verified employers. No noise.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="rounded-full px-6 text-base">
              <Link to="/auth" search={{ mode: "signup" }}>
                Get started <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-6 text-base">
              <Link to="/dashboard">Explore jobs</Link>
            </Button>
          </div>
          <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
            <div><span className="font-display text-2xl font-semibold text-foreground">2.4k</span><div>creatives</div></div>
            <div className="h-8 w-px bg-border" />
            <div><span className="font-display text-2xl font-semibold text-foreground">540+</span><div>open roles</div></div>
            <div className="h-8 w-px bg-border" />
            <div><span className="font-display text-2xl font-semibold text-foreground">98%</span><div>verified</div></div>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-ink shadow-lift">
            <img
              src={heroImg}
              alt="Creative network visualization connecting designers, brands and opportunities"
              width={1376}
              height={800}
              className="h-full w-full object-cover object-right scale-[1.15]"
            />
            {/* Subtle warm overlay to harmonize with cream palette */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-ink/40 via-transparent to-coral/10 mix-blend-multiply" />
          </div>
          {/* Floating accent cards (positioned over neutral edges only) */}
          <div
            className="absolute -left-4 top-8 hidden w-44 rounded-2xl bg-paper p-4 shadow-lift animate-float md:block"
            style={{ ["--r" as string]: "-4deg" }}
          >
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">New role</div>
            <div className="mt-1 font-display text-sm font-semibold leading-tight">Brand Identity Designer</div>
            <div className="mt-2 text-xs text-primary font-semibold">$2.5k – $4.5k</div>
          </div>
          <div
            className="absolute -right-3 bottom-10 hidden w-40 rounded-2xl bg-cream p-4 shadow-lift animate-float md:block"
            style={{ ["--r" as string]: "5deg", animationDelay: "1.5s" }}
          >
            <div className="text-[10px] uppercase tracking-widest text-coral">Application</div>
            <div className="mt-1 font-display text-sm font-semibold text-ink">Accepted ✦</div>
            <div className="mt-1 text-xs text-foreground/70">Lumen Labs · Motion</div>
          </div>
        </div>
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
    <section id="features" className="border-y border-border/60 bg-paper/60">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-coral">Why Creativo</span>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl text-balance">
            A platform that respects your craft.
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl bg-paper p-7 shadow-card">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/70 text-pretty">{f.body}</p>
            </div>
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
    <section id="pricing" className="mx-auto max-w-7xl px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-mono uppercase tracking-[0.2em] text-coral">Pricing</span>
        <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl text-balance">
          Simple, fair, creative-first.
        </h2>
      </div>
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {tiers.map((t) => (
          <div
            key={t.name}
            className={`relative flex flex-col rounded-2xl p-8 shadow-card ${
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
