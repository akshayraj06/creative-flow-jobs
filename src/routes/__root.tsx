import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import appCss from "../styles.css?url";
import { AuthProvider } from "@/lib/auth";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-8xl font-semibold text-primary">404</h1>
        <h2 className="mt-4 font-display text-2xl">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          Back home
        </Link>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Creativo — Where creative talent meets real opportunity" },
      { name: "description", content: "The dedicated platform for creative jobs. Designers, writers, editors and creators find quality work — employers find verified talent." },
      { property: "og:title", content: "Creativo — Where creative talent meets real opportunity" },
      { name: "twitter:title", content: "Creativo — Where creative talent meets real opportunity" },
      { property: "og:description", content: "The dedicated platform for creative jobs. Designers, writers, editors and creators find quality work — employers find verified talent." },
      { name: "twitter:description", content: "The dedicated platform for creative jobs. Designers, writers, editors and creators find quality work — employers find verified talent." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/Y3XGbdIOcEd2X8ZZFaVdDA2iZaD2/social-images/social-1776783747312-Firefly_Gemini_Flash_Create_a_website_hero_background_for_a_SaaS_product._Theme-_A_startup_that_finds_crea_231433.webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/Y3XGbdIOcEd2X8ZZFaVdDA2iZaD2/social-images/social-1776783747312-Firefly_Gemini_Flash_Create_a_website_hero_background_for_a_SaaS_product._Theme-_A_startup_that_finds_crea_231433.webp" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <AuthProvider>
      <Outlet />
      <Toaster richColors position="top-center" />
    </AuthProvider>
  );
}
