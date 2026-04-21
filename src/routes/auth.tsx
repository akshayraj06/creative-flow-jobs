import { createFileRoute, Link, useNavigate, redirect } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { ArrowLeft, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import logo from "@/assets/creativo-logo.jpg";

const searchSchema = z.object({
  mode: z.enum(["login", "signup"]).optional(),
});

export const Route = createFileRoute("/auth")({
  validateSearch: (s): { mode?: "login" | "signup" } => searchSchema.parse(s),
  head: () => ({
    meta: [
      { title: "Sign in to Creativo" },
      { name: "description", content: "Log in or create a Creativo account to find creative jobs." },
    ],
  }),
  beforeLoad: async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) throw redirect({ to: "/dashboard" });
  },
  component: AuthPage,
});

function AuthPage() {
  const { mode } = Route.useSearch();
  const isSignup = mode === "signup";
  void isSignup;

  return (
    <div className="min-h-screen bg-cream">
      <div className="mx-auto grid min-h-screen max-w-7xl lg:grid-cols-2">
        {/* Left brand panel */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-ink p-10 text-primary-foreground lg:flex">
          <Link to="/" className="flex items-center" aria-label="Creativo home">
            <span className="inline-flex items-center rounded-xl bg-cream px-3 py-2">
              <img src={logo} alt="Creativo" className="h-8 w-auto" width={32} height={32} style={{ objectFit: "contain" }} />
            </span>
          </Link>
          <div>
            <h2 className="font-display text-5xl font-semibold leading-tight text-balance">
              "Found my first three clients in two weeks. The brief quality is unreal."
            </h2>
            <p className="mt-6 text-sm text-primary-foreground/70">
              — Mira S., Brand designer
            </p>
          </div>
          <div className="text-xs text-primary-foreground/50">© {new Date().getFullYear()} Creativo</div>
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-coral/20 blur-3xl" />
        </div>

        {/* Right form panel */}
        <div className="flex items-center justify-center p-6">
          <div className="w-full max-w-md">
            <Link to="/" className="mb-8 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4" /> Back home
            </Link>
            {isSignup ? <SignupForm /> : <LoginForm />}
          </div>
        </div>
      </div>
    </div>
  );
}

function LoginForm() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success("Welcome back!");
    navigate({ to: "/dashboard" });
  };

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold tracking-tight">Welcome back</h1>
      <p className="mt-2 text-sm text-muted-foreground">Log in to continue your creative journey.</p>

      <form onSubmit={submit} className="mt-8 space-y-4">
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-1.5" />
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="mt-1.5" />
        </div>
        <Button type="submit" disabled={loading} className="w-full rounded-full" size="lg">
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          Log in
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        New to Creativo?{" "}
        <Link to="/auth" search={{ mode: "signup" }} className="font-medium text-primary hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}

const signupSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  password: z.string().min(6, "At least 6 characters").max(100),
  role: z.enum(["creative", "employer"]),
  skills: z.string().max(300).optional(),
  portfolio: z.string().trim().max(300).optional(),
});

function SignupForm() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<"creative" | "employer">("creative");
  const [form, setForm] = useState({ fullName: "", email: "", password: "", skills: "", portfolio: "" });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const parsed = signupSchema.safeParse({ ...form, role });
    if (!parsed.success) {
      return toast.error(parsed.error.issues[0]?.message || "Invalid input");
    }
    setLoading(true);
    const redirectUrl = `${window.location.origin}/dashboard`;
    const { data, error } = await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: {
        emailRedirectTo: redirectUrl,
        data: { full_name: parsed.data.fullName, role: parsed.data.role },
      },
    });
    if (error) {
      setLoading(false);
      return toast.error(error.message);
    }
    // Update profile with extra fields (skills/portfolio) if signed in
    if (data.user) {
      const skills = (form.skills || "").split(",").map((s) => s.trim()).filter(Boolean);
      await supabase.from("profiles").update({
        skills,
        portfolio_url: form.portfolio || "",
      }).eq("id", data.user.id);
    }
    setLoading(false);
    toast.success("Account created — let's go!");
    navigate({ to: "/dashboard" });
  };

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold tracking-tight">Create your account</h1>
      <p className="mt-2 text-sm text-muted-foreground">Join Creativo and start finding (or filling) creative roles.</p>

      <form onSubmit={submit} className="mt-6 space-y-4">
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-muted p-1">
          {(["creative", "employer"] as const).map((r) => (
            <button
              type="button"
              key={r}
              onClick={() => setRole(r)}
              className={`rounded-lg py-2 text-sm font-medium capitalize transition ${
                role === r ? "bg-paper shadow-soft text-foreground" : "text-muted-foreground"
              }`}
            >
              I'm a {r}
            </button>
          ))}
        </div>

        <div>
          <Label htmlFor="fullName">Full name</Label>
          <Input id="fullName" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required className="mt-1.5" />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="mt-1.5" />
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required className="mt-1.5" />
        </div>

        {role === "creative" && (
          <>
            <div>
              <Label htmlFor="skills">Skills <span className="text-muted-foreground">(comma-separated)</span></Label>
              <Input id="skills" placeholder="Figma, Illustrator, Branding" value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="portfolio">Portfolio URL</Label>
              <Input id="portfolio" type="url" placeholder="https://" value={form.portfolio} onChange={(e) => setForm({ ...form, portfolio: e.target.value })} className="mt-1.5" />
            </div>
          </>
        )}

        <Button type="submit" disabled={loading} className="w-full rounded-full" size="lg">
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          Create account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link to="/auth" search={{ mode: "login" }} className="font-medium text-primary hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
