import { Link } from "@tanstack/react-router";
import { Menu, MessageCircle, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { navItems, site, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

function GranuleMark({ className }: { className?: string }) {
  const dots = [
    { x: 0, y: 0 },
    { x: 1, y: 0 },
    { x: 2, y: 0 },
    { x: 0, y: 1 },
    { x: 1, y: 1 },
    { x: 2, y: 1 },
    { x: 0, y: 2 },
    { x: 1, y: 2 },
    { x: 2, y: 2 },
  ];

  return (
    <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
      {dots.map((dot, index) => (
        <circle
          key={`${dot.x}-${dot.y}`}
          cx={4 + dot.x * 10}
          cy={4 + dot.y * 10}
          r={index === 4 ? 4.2 : 3.2}
          fill={index === 4 ? "var(--granule)" : "currentColor"}
          opacity={index === 4 ? 1 : 0.55}
        />
      ))}
    </svg>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5">
        <Link to="/" className="flex items-center gap-2.5 text-foreground">
          <GranuleMark className="h-7 w-7 text-primary" />
          <span className="font-display text-lg font-bold tracking-tight">{site.name}</span>
          <span className="label-mono hidden text-muted-foreground sm:inline">
            {site.tagline}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              activeProps={{ className: "text-foreground" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
          <Button asChild variant="granule" size="sm" className="ml-2">
            <a href={whatsappLink()} target="_blank" rel="noreferrer">
              <MessageCircle />
              WhatsApp
            </a>
          </Button>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-input text-foreground md:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <div className={cn("border-t border-border md:hidden", open ? "block" : "hidden")}>
        <nav className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-5 py-3">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              activeProps={{ className: "text-foreground" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
          <Button asChild variant="granule" size="sm" className="mt-2">
            <a href={whatsappLink()} target="_blank" rel="noreferrer">
              <MessageCircle />
              Falar no WhatsApp
            </a>
          </Button>
        </nav>
      </div>
    </header>
  );
}
