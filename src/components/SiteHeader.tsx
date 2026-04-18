import { Link } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import logo from "@/assets/creativo-logo.jpg";

export function SiteHeader() {
  const { user } = useAuth();
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-cream/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center" aria-label="Creativo home">
          <img src={logo} alt="Creativo" className="h-9 w-auto" width={36} height={36} style={{ objectFit: "contain" }} />
        </Link>
        <nav className="hidden items-center gap-8 md:flex text-sm font-medium text-foreground/80">
          <Link to="/" hash="features" className="hover:text-foreground transition">Features</Link>
          <Link to="/" hash="pricing" className="hover:text-foreground transition">Pricing</Link>
          {user && <Link to="/dashboard" className="hover:text-foreground transition">Dashboard</Link>}
        </nav>
        <div className="flex items-center gap-2">
          {user ? (
            <Button asChild size="sm"><Link to="/dashboard">Open dashboard</Link></Button>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm"><Link to="/auth">Log in</Link></Button>
              <Button asChild size="sm"><Link to="/auth" search={{ mode: "signup" }}>Get started</Link></Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
