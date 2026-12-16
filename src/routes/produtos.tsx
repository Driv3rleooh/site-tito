import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { materials } from "@/lib/catalog";
import { whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/produtos")({
  head: () => ({
    meta: [
      { title: "Materiais | JCG Group Polímeros" },
      { name: "description", content: "Conheça as famílias de polímeros e consulte disponibilidade e valores por quilo com a JCG Group Polímeros." },
    ],
  }),
  component: Produtos,
});

function Produtos() {
  return (
    <>
      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto w-full max-w-[1440px] px-5 pb-20 pt-36 md:px-10 md:pb-28">
          <p className="eyebrow eyebrow-green">PORTFÓLIO DE MATERIAIS</p>
          <h1 className="section-title mt-7 max-w-4xl">Polímeros para diferentes <em>necessidades industriais.</em></h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-white/60">Explore as categorias e consulte nossa equipe sobre disponibilidade, características e valor por quilo.</p>
        </div>
      </section>
      <section className="bg-[#111619]">
        <div className="mx-auto grid max-w-[1440px] gap-px px-5 py-16 md:grid-cols-2 md:px-10">
          {materials.map((material, index) => (
            <article key={material.slug} className="flex min-h-[330px] flex-col border border-white/10 bg-[#151b1e] p-7 md:p-10">
              <span className="label-mono text-granule">0{index+1} / POLÍMERO</span>
              <h2 className="mt-7 font-display text-5xl font-semibold tracking-tight text-white">{material.name}</h2>
              <p className="mt-2 text-sm text-white/55">{material.fullName}</p>
              <p className="mt-6 max-w-lg text-sm leading-7 text-white/65">{material.summary}</p>
              <div className="mt-5">
                <p className="label-mono text-white/40">APLICAÇÕES</p>
                <ul className="mt-3 flex flex-wrap gap-2">{material.applications.map((application) => <li key={application} className="border border-white/15 px-3 py-2 text-xs text-white/65">{application}</li>)}</ul>
              </div>
              <div className="mt-auto pt-8">
                <Button asChild variant="granule"><a href={whatsappLink(`Olá! Gostaria de consultar a disponibilidade e o valor por kg do material ${material.name}.`)}><MessageCircle /> Consultar disponibilidade <ArrowUpRight /></a></Button>
              </div>
            </article>
          ))}
        </div>
        <p className="mx-auto max-w-[1440px] px-5 pb-16 text-xs text-white/40 md:px-10">A disponibilidade é confirmada mediante consulta. Os materiais são comercializados por quilo.</p>
      </section>
    </>
  );
}
