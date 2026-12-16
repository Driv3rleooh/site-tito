import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";

import { navItems, site, whatsappLink } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-5 py-16 md:grid-cols-[1.5fr_1fr_1fr] md:px-10">
        <div>
          <p className="font-display text-2xl font-bold tracking-tight text-white">{site.name}</p>
          <p className="label-mono mt-3 text-granule">{site.tagline}</p>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/55">{site.description}</p>
          <a href={whatsappLink()} className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-granule hover:text-white">
            <MessageCircle className="h-4 w-4" /> Conversar com a equipe <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div>
          <p className="label-mono text-white/40">Explore</p>
          <ul className="mt-5 space-y-3 text-sm text-white/65">
            {navItems.map((item) => (
              <li key={item.label}>
                {item.to.startsWith("/") && !item.to.includes("#") ? (
                  <Link to={item.to} className="hover:text-granule">{item.label}</Link>
                ) : (
                  <a href={item.to} className="hover:text-granule">{item.label}</a>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="label-mono text-white/40">Localização</p>
          <div className="mt-5 flex items-start gap-3 text-sm leading-6 text-white/65">
            <MapPin className="mt-1 h-4 w-4 shrink-0 text-granule" />
            <p>{site.address || "Endereço a confirmar"}{site.city ? <><br />{site.city}</> : null}</p>
          </div>
          <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex text-sm text-granule hover:text-white">
            Ver no Google Maps <ArrowUpRight className="ml-1 h-4 w-4" />
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-5 py-5 text-xs text-white/35 md:flex-row md:items-center md:justify-between md:px-10">
          <span>© {new Date().getFullYear()} {site.name}. Todos os direitos reservados.</span>
          <span>Transformação de polímeros · Matéria-prima granulada</span>
        </div>
      </div>
    </footer>
  );
}
