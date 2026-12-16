import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { materials } from "@/lib/catalog";
import { whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/produtos")({
  head: () => ({
    meta: [
      { title: "Produtos — Granulados de PE, PP e reciclados | MT Polímeros" },
      {
        name: "description",
        content:
          "Catálogo de granulados plásticos: PEAD, PEBD, PP homopolímero e copolímero, e granulados reciclados, com aplicações e formatos disponíveis.",
      },
      { property: "og:title", content: "Produtos — MT Polímeros Granulados" },
      {
        property: "og:description",
        content:
          "Polietileno, polipropileno e reciclados com ficha técnica e laudo por lote.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Produtos,
});

function Produtos() {
  return (
    <>
      <section className="border-b border-border bg-ink text-ink-foreground">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 md:py-20">
          <p className="label-mono text-granule">Catálogo</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight sm:text-5xl">
            Granulados para injeção, sopro e extrusão
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted">
            Cada material sai com ficha técnica, índice de fluidez, densidade e laudo do lote. Se a
            sua exigência for específica, a gente monta a mistura.
          </p>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto w-full max-w-6xl px-5 py-16">
          <div className="grid gap-6 md:grid-cols-2">
            {materials.map((material) => (
              <article
                key={material.slug}
                className="flex flex-col rounded-xl border border-border bg-card p-7 transition-shadow hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="label-mono text-muted-foreground">{material.family}</p>
                    <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">
                      {material.name}
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">{material.fullName}</p>
                  </div>
                  {material.recycled ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-soft px-3 py-1 text-xs font-medium text-foreground">
                      <BadgeCheck className="h-3.5 w-3.5 text-teal" />
                      Reciclado
                    </span>
                  ) : null}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {material.summary}
                </p>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <p className="label-mono text-granule-deep">Aplicações</p>
                    <ul className="mt-2 space-y-1 text-sm text-foreground">
                      {material.applications.map((application) => (
                        <li key={application}>— {application}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="label-mono text-granule-deep">Formatos</p>
                    <ul className="mt-2 space-y-1 text-sm text-foreground">
                      {material.formats.map((format) => (
                        <li key={format}>— {format}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Button asChild variant="granule" size="sm">
                    <a
                      href={whatsappLink(`Olá! Gostaria de um orçamento de ${material.name}.`)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle />
                      Cotar {material.name}
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="sm">
                    <Link to="/contato" search={{ material: material.name }}>
                      Enviar formulário
                      <ArrowRight />
                    </Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-6 px-5 py-14 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Não achou o grau que você precisa?
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
              Trabalhamos com misturas, cor e carga sob especificação. Manda a aplicação que a
              gente verifica a disponibilidade.
            </p>
          </div>
          <Button asChild variant="granule" size="lg">
            <a href={whatsappLink()} target="_blank" rel="noreferrer">
              <MessageCircle />
              Falar no WhatsApp
            </a>
          </Button>
        </div>
      </section>
    </>
  );
}
