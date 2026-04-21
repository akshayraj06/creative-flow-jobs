import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { LayoutGrid, Bookmark, Send, User, PlusSquare, LogOut, Database } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { type ReactNode } from "react";
import logo from "@/assets/creativo-logo.png";

type NavItem = { to: string; label: string; icon: typeof LayoutGrid; exact?: boolean };
const navItems: NavItem[] = [
  { to: "/dashboard", label: "Job feed", icon: LayoutGrid, exact: true },
  { to: "/dashboard/saved", label: "Saved jobs", icon: Bookmark },
  { to: "/dashboard/applications", label: "Applications", icon: Send },
  { to: "/dashboard/profile", label: "Profile", icon: User },
  { to: "/dashboard/admin", label: "Admin (CRUD)", icon: Database },
];

export function DashboardShell({ children }: { children: ReactNode }) {
  const { profile, signOut } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const isEmployer = profile?.role === "employer";

  const handleLogout = async () => {
    await signOut();
    navigate({ to: "/" });
  };

  return (
    <div className="min-h-screen bg-cream">
      <div className="mx-auto flex max-w-7xl gap-8 px-4 py-8 lg:px-6">
        <aside className="sticky top-8 hidden h-[calc(100vh-4rem)] w-64 shrink-0 flex-col rounded-2xl bg-paper p-5 shadow-card lg:flex">
          <Link to="/" className="mb-8 flex items-center px-2" aria-label="Creativo home">
            <img src={logo} alt="Creativo" className="h-12 w-auto" style={{ objectFit: "contain" }} />
          </Link>

          <nav className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = item.exact ? pathname === item.to : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                    active
                      ? "bg-primary text-primary-foreground shadow-soft"
                      : "text-foreground/80 hover:bg-accent"
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
            {isEmployer && (
              <Link
                to="/dashboard/post-job"
                className={`mt-2 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  pathname === "/dashboard/post-job"
                    ? "bg-primary text-primary-foreground shadow-soft"
                    : "text-foreground/80 hover:bg-accent"
                }`}
              >
                <PlusSquare className="h-4 w-4" />
                Post a job
              </Link>
            )}
          </nav>

          <div className="mt-auto flex items-center gap-3 border-t border-border pt-4">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-accent font-display text-sm font-semibold">
              {(profile?.full_name || "U").slice(0, 1).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{profile?.full_name || "You"}</p>
              <p className="truncate text-xs text-muted-foreground capitalize">{profile?.role}</p>
            </div>
            <Button size="icon" variant="ghost" onClick={handleLogout} aria-label="Sign out">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </aside>

        <main className="min-w-0 flex-1 pb-16">{children}</main>
      </div>

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 rounded-full border border-border bg-paper/95 px-2 py-2 shadow-lift backdrop-blur lg:hidden">
        {navItems.map((item) => {
          const active = item.exact ? pathname === item.to : pathname.startsWith(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`grid h-10 w-10 place-items-center rounded-full transition ${
                active ? "bg-primary text-primary-foreground" : "text-foreground/70"
              }`}
              aria-label={item.label}
            >
              <item.icon className="h-4 w-4" />
            </Link>
          );
        })}
        <button
          onClick={handleLogout}
          className="grid h-10 w-10 place-items-center rounded-full text-foreground/70 transition hover:bg-accent"
          aria-label="Sign out"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </nav>
    </div>
  );
}
