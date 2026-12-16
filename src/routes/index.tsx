import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  FileCheck2,
  Layers,
  MessageCircle,
  Package,
  Ruler,
  Truck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { materials } from "@/lib/catalog";
import { whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MT Polímeros — Granulados plásticos de PE, PP e reciclados" },
      {
        name: "description",
        content:
          "Matéria-prima plástica granulada com laudo técnico e lote rastreável: PEAD, PEBD, PP homopolímero e copolímero, e granulados reciclados.",
      },
      { property: "og:title", content: "MT Polímeros — Granulados plásticos" },
      {
        property: "og:description",
        content:
          "Polietileno, polipropileno e granulados reciclados com ficha técnica, amostra e entrega programada.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const stats = [
  { value: "8", label: "linhas de material" },
  { value: "100%", label: "dos lotes com laudo" },
  { value: "72h", label: "para despacho" },
  { value: "1 saca", label: "pedido mínimo" },
];

const steps = [
  {
    icon: Layers,
    title: "Você diz a aplicação",
    text: "Peça, processo e exigência. A gente traduz isso em família e grau de material.",
  },
  {
    icon: Ruler,
    title: "Recebe a especificação",
    text: "Ficha técnica com índice de fluidez, densidade e faixa de processamento.",
  },
  {
    icon: FileCheck2,
    title: "Amostra e laudo",
    text: "Amostra do lote antes do fechamento, com laudo de conformidade.",
  },
  {
    icon: Truck,
    title: "Entrega programada",
    text: "Despacho agendado e rastreabilidade do lote até a sua linha de produção.",
  },
];

const info = [
  {
    icon: Package,
    title: "Pedido mínimo",
    text: "A partir de 1 saca. Para volumes maiores, a gente monta um cronograma de entrega.",
  },
  {
    icon: FileCheck2,
    title: "Laudo por lote",
    text: "Cada lote sai com laudo de conformidade e identificação para rastreabilidade.",
  },
  {
    icon: Truck,
    title: "Prazo de despacho",
    text: "Material em estoque sai em até 72h após a confirmação do pedido.",
  },
  {
    icon: Ruler,
    title: "Mistura sob especificação",
    text: "Cor, carga e aditivação ajustados para a sua peça, quando o grau padrão não fecha.",
  },
];

function Index() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <div className="absolute inset-0">
          <img
            src="/images/hero-granulados.jpg"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/45" />
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-5 py-24 md:py-32">
          <div className="rise max-w-2xl">
            <p className="label-mono text-granule">Matéria-prima plástica granulada</p>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.04] sm:text-5xl md:text-6xl">
              O grânulo certo para a sua peça sair no primeiro lote.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg">
              Polietileno, polipropileno e granulados reciclados com ficha técnica, laudo por lote
              e entrega programada para não parar a sua produção.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild variant="granule" size="lg">
                <a href={whatsappLink()} target="_blank" rel="noreferrer">
                  <MessageCircle />
                  Falar no WhatsApp
                </a>
              </Button>
              <Button asChild variant="outlineInk" size="lg">
                <Link to="/produtos">Ver produtos</Link>
              </Button>
            </div>
          </div>

          <dl className="mt-16 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-6 border-t border-ink-border pt-8 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-3xl font-bold text-granule">{stat.value}</dt>
                <dd className="mt-1 text-sm text-ink-muted">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-b border-border bg-background">
        <div className="mx-auto w-full max-w-6xl px-5 py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-xl">
              <p className="label-mono text-granule-deep">Linha de materiais</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Polietileno, polipropileno e reciclados
              </h2>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link to="/produtos">
                Catálogo completo
                <ArrowRight />
              </Link>
            </Button>
          </div>

          <ul className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {materials.map((material) => (
              <li key={material.slug} className="bg-card p-6 transition-colors hover:bg-secondary">
                <p className="label-mono text-muted-foreground">{material.family}</p>
                <p className="mt-3 font-display text-2xl font-bold tracking-tight">
                  {material.name}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {material.fullName}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-border bg-secondary">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-20 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div className="overflow-hidden rounded-xl border border-border">
            <img
              src="/images/granulados-cores.jpg"
              alt="Fileiras de grânulos plásticos em diferentes cores sobre uma superfície neutra"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div>
            <p className="label-mono text-granule-deep">Como trabalhamos</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Especificação antes do preço
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
              Antes de cotar, a gente entende a peça, o processo e a exigência. Assim você recebe
              o grau certo, com amostra e laudo, em vez de uma lista de resinas genéricas.
            </p>

            <ol className="mt-10 space-y-6">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-ink text-granule">
                    <step.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-base font-semibold">
                      <span className="label-mono mr-2 text-muted-foreground">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {step.title}
                    </p>
                    <p className="mt-1 max-w-md text-sm leading-relaxed text-muted-foreground">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background">
        <div className="mx-auto w-full max-w-6xl px-5 py-20">
          <p className="label-mono text-granule-deep">Informações gerais</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            O que você precisa saber antes de pedir
          </h2>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {info.map((item) => (
              <div key={item.title} className="rounded-xl border border-border bg-card p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-ink text-granule">
                  <item.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto w-full max-w-6xl px-5 py-20">
          <div className="grain-field rounded-2xl border border-border bg-card px-6 py-14 text-center sm:px-12">
            <p className="label-mono text-granule-deep">Contato</p>
            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
              Manda a aplicação que a gente devolve a especificação
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              Fale com a equipe no WhatsApp e receba ficha técnica, disponibilidade de lote e prazo
              de entrega.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild variant="granule" size="lg">
                <a href={whatsappLink()} target="_blank" rel="noreferrer">
                  <MessageCircle />
                  Falar no WhatsApp
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/contato">Enviar formulário</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
