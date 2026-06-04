import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/research", label: "Research" },
  { to: "/teaching", label: "Teaching" },
  { to: "/publications", label: "Publications" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);

    onScroll();
    window.addEventListener("scroll", onScroll);

    // Default Dark Mode
    const savedTheme = localStorage.getItem("theme");

    if (!savedTheme) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.toggle(
        "dark",
        savedTheme === "dark"
      );
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-smooth ${
        scrolled ? "glass shadow-card" : "bg-background/0"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between md:h-20">
        <Link
          to="/"
          className="flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <div className="grid h-10 w-10 place-items-center rounded-xl gradient-primary font-display text-base font-bold text-primary-foreground shadow-glow">
            PD
          </div>

          <div className="leading-tight">
            <div className="font-display text-base font-bold text-foreground sm:text-lg">
              Pravin Dabhade
            </div>

            <div className="text-[10px] font-medium uppercase tracking-widest text-primary sm:text-xs">
              Assistant Professor
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-sm font-medium text-foreground/75 transition-smooth hover:text-primary"
              activeProps={{
                className: "text-primary font-semibold",
              }}
              activeOptions={{
                exact: n.to === "/",
              }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <Link
            to="/contact"
            className="hidden rounded-full gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition-smooth hover:scale-[1.03] md:inline-flex"
          >
            Get in touch
          </Link>

          <button
            className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card lg:hidden"
            onClick={() => setOpen((s) => !s)}
            aria-label="Menu"
          >
            {open ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <div className="container-x flex flex-col py-4">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="py-3 text-sm font-medium text-foreground/80"
                activeProps={{
                  className: "text-primary font-semibold",
                }}
                activeOptions={{
                  exact: n.to === "/",
                }}
              >
                {n.label}
              </Link>
            ))}

            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full gradient-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground"
            >
              Get in touch
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}