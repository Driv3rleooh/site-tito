import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Recycle, ShieldCheck, Target } from "lucide-react";

import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export const Route = createFileRoute("/empresa")({
  head: () => ({
    meta: [
      { title: "Empresa — MT Polímeros Granulados" },
      {
        name: "description",
        content:
          "A MT Polímeros fornece matéria-prima plástica granulada com especificação técnica, amostra antes do fechamento e rastreabilidade de lote.",
      },
      { property: "og:title", content: "Empresa — MT Polímeros Granulados" },
      {
        property: "og:description",
        content:
          "Fornecedor de granulados plásticos com especificação técnica e rastreabilidade de lote.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Empresa,
});

const values = [
  {
    icon: Target,
    title: "Especificação primeiro",
    text: "Nenhuma cotação sai sem entender a peça, o processo e a exigência de quem compra.",
  },
  {
    icon: ShieldCheck,
    title: "Lote rastreável",
    text: "Cada saca sai com laudo e identificação do lote, do recebimento até a sua linha.",
  },
  {
    icon: Recycle,
    title: "Reciclado com procedência",
    text: "Granulados de pós-consumo com origem declarada, para peças que aceitam material reciclado.",
  },
];

function Empresa() {
  return (
    <>
      <section className="border-b border-border bg-ink text-ink-foreground">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 md:py-20">
          <p className="label-mono text-granule">A empresa</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight sm:text-5xl">
            Fornecedor de granulados que fala a língua da sua produção
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted">
            A {site.name} fornece matéria-prima plástica granulada para indústrias de injeção,
            sopro e extrusão. O compromisso é simples: a especificação certa, no prazo combinado,
            com documento que sustente o lote.
          </p>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-20 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <p className="label-mono text-granule-deep">Como operamos</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Estoque próprio, amostra antes do fechamento
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
              Mantemos estoque das famílias mais procuradas e buscamos graus específicos sob
              encomenda. Antes de fechar um volume, você recebe amostra do lote para validar no
              seu processo — sem custo e sem compromisso.
            </p>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
              O time técnico atende por telefone e e-mail, e a entrega é programada para chegar
              junto com o seu plano de produção.
            </p>
            <Button asChild variant="granule" size="lg" className="mt-8">
              <Link to="/contato">
                Falar com a equipe
                <ArrowRight />
              </Link>
            </Button>
          </div>

          <div className="overflow-hidden rounded-xl border border-border">
            <img
              src="/images/granulados-cores.jpg"
              alt="Fileiras de grânulos plásticos em diferentes cores sobre uma superfície neutra"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary">
        <div className="mx-auto w-full max-w-6xl px-5 py-20">
          <p className="label-mono text-granule-deep">O que sustenta o trabalho</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            Três compromissos que não mudam
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map((value) => (
              <div key={value.title} className="rounded-xl border border-border bg-card p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-md bg-ink text-granule">
                  <value.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
