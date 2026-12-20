import { useEffect, useState } from "react";
import { IMG } from "@/lib/mmc-images";
import { ChevronIcon } from "./Chevron";

const NAV = [
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#gallery", label: "Gallery" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-navy/95 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.2)]"
            : "bg-transparent",
        ].join(" ")}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 sm:h-20 items-center justify-between">
            <a href="#top" className="flex items-center gap-3 group">
              <img
                src={IMG.logo}
                alt="MMC Projects logo"
                className="h-10 w-10 rounded-sm object-cover ring-1 ring-white/10"
              />
              <div className="hidden sm:block leading-tight">
                <div className="font-display text-concrete text-lg tracking-wider">MMC PROJECTS</div>
                <div className="text-[10px] tracking-[0.28em] text-orange font-semibold">INFRASTRUCTURE SERVICES</div>
              </div>
            </a>

            <nav className="hidden lg:flex items-center gap-1">
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  className="relative px-4 py-2 text-sm font-medium tracking-wide text-concrete/85 hover:text-concrete transition-colors group"
                >
                  {n.label}
                  <span className="absolute left-4 right-4 -bottom-0.5 h-[2px] bg-orange scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                </a>
              ))}
              <a
                href="#contact"
                className="ml-3 chevron-clip-r bg-orange px-6 py-3 text-sm font-bold text-navy-deep uppercase tracking-wider hover:bg-orange-bright transition-colors"
              >
                Request a Quote
              </a>
            </nav>

            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden relative w-10 h-10 grid place-items-center text-concrete"
            >
              <span className={`block w-6 h-0.5 bg-current transition-all ${open ? "rotate-45 translate-y-[3px]" : "-translate-y-[5px]"}`} />
              <span className={`block w-6 h-0.5 bg-current absolute transition-all ${open ? "opacity-0" : ""}`} />
              <span className={`block w-6 h-0.5 bg-current transition-all ${open ? "-rotate-45 -translate-y-[3px]" : "translate-y-[5px]"}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        className={[
          "fixed inset-0 z-40 bg-navy-deep transition-all duration-500 lg:hidden",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        ].join(" ")}
      >
        <div className="h-full flex flex-col justify-center px-8">
          {NAV.map((n, i) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block py-3 font-display text-4xl text-concrete hover:text-orange transition-colors"
              style={{
                transform: open ? "translateX(0)" : "translateX(-30px)",
                opacity: open ? 1 : 0,
                transition: `all 0.4s ${0.1 + i * 0.06}s cubic-bezier(0.7,0,0.2,1)`,
              }}
            >
              <ChevronIcon className="inline-block w-4 h-2 mr-4 text-orange -rotate-90" />
              {n.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-8 chevron-clip-r inline-block bg-orange px-6 py-4 text-sm font-bold text-navy-deep uppercase tracking-wider self-start"
            style={{
              opacity: open ? 1 : 0,
              transition: `opacity 0.4s ${0.1 + NAV.length * 0.06}s ease`,
            }}
          >
            Request a Quote
          </a>
        </div>
      </div>
    </>
  );
}
