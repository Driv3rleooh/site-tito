import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { navItems, site, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

function BrandMark() {
  return (
    <img
      src="/images/jcg-group-logo.svg"
      alt="JCG Group Polímeros"
      className="h-12 w-12 shrink-0 rounded-full object-contain md:h-14 md:w-14"
    />
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={cn("site-header", scrolled && "site-header-scrolled")}>
      <div className="mx-auto flex h-[76px] w-full max-w-[1440px] items-center justify-between gap-5 px-5 md:px-10">
        <Link to="/" onClick={close} className="flex shrink-0 items-center gap-3 text-white">
          <BrandMark />
          <span className="font-display text-lg font-bold tracking-tight">{site.name}</span>
        </Link>

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Navegação principal">
          {navItems.map((item) => (
            <a key={item.label} href={item.to} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden xl:block">
          <Button asChild variant="granule" size="sm">
            <a href={whatsappLink()}><MessageCircle /> Fazer orçamento <ArrowUpRight /></a>
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-white xl:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <div className={cn("mobile-menu xl:hidden", open ? "block" : "hidden")}>
        <nav className="mx-auto flex max-w-[1440px] flex-col gap-1 px-5 py-5 md:px-10" aria-label="Navegação móvel">
          {navItems.map((item) => (
            <a key={item.label} href={item.to} onClick={close} className="mobile-nav-link">
              {item.label}
            </a>
          ))}
          <Button asChild variant="granule" className="mt-3">
            <a href={whatsappLink()} onClick={close}><MessageCircle /> Fazer orçamento</a>
          </Button>
        </nav>
      </div>
    </header>
  );
}
