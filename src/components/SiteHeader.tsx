import { Link } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { toast } from "sonner";
import logo from "@/assets/creativo-logo.png";

export function SiteHeader() {
  const { user, signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
    toast.success("Signed out");
  };

  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-cream/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center" aria-label="Creativo home">
          <img src={logo} alt="Creativo" className="h-14 md:h-16 w-auto" style={{ objectFit: "contain" }} />
        </Link>
        <nav className="hidden items-center gap-8 md:flex text-sm font-medium text-foreground/80">
          <Link to="/" hash="features" className="hover:text-foreground transition">Features</Link>
          <Link to="/" hash="pricing" className="hover:text-foreground transition">Pricing</Link>
          {user && <Link to="/dashboard" className="hover:text-foreground transition">Dashboard</Link>}
        </nav>
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Button asChild size="sm"><Link to="/dashboard"><span className="hidden sm:inline">Open dashboard</span><span className="sm:hidden">Dashboard</span></Link></Button>
              <Button size="sm" variant="ghost" onClick={handleLogout} aria-label="Log out">
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Log out</span>
              </Button>
            </>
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
