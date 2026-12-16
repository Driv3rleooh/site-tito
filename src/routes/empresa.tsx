import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Factory, Recycle, Settings2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { site, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/empresa")({
  head: () => ({
    meta: [
      { title: "Empresa | JCG Group Polímeros" },
      { name: "description", content: "Conheça a atuação da JCG Group Polímeros no processamento, extrusão e granulação de materiais plásticos." },
    ],
  }),
  component: Empresa,
});

const pillars = [
  { icon: Factory, title: "Processamento", text: "Etapas industriais voltadas à transformação de materiais plásticos." },
  { icon: Settings2, title: "Extrusão", text: "Processo de transformação que integra a preparação do material." },
  { icon: Recycle, title: "Granulação", text: "Materiais transformados em grânulos para diferentes aplicações." },
];

function Empresa() {
  return (
    <>
      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-[1440px] px-5 pb-24 pt-36 md:px-10">
          <p className="eyebrow eyebrow-green">SOBRE A EMPRESA</p>
          <h1 className="section-title mt-7 max-w-4xl">Tecnologia e transformação em cada <em>etapa.</em></h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-white/60">A {site.name} atua no processamento e na transformação de materiais plásticos por meio de processos de extrusão e granulação, fornecendo matéria-prima para diferentes necessidades da indústria.</p>
        </div>
      </section>
      <section className="bg-[#0a174e]">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 md:px-10 lg:grid-cols-2 lg:items-center">
          <img src="/images/granulados-cores.jpg" alt="Grânulos plásticos em diferentes cores" className="h-[420px] w-full object-cover" />
          <div><p className="eyebrow eyebrow-green">NOSSA ATUAÇÃO</p><h2 className="section-title mt-6">Matéria-prima para <em>novos caminhos.</em></h2><p className="mt-6 text-base leading-8 text-white/60">Cada polímero possui propriedades e possibilidades de aplicação próprias. Por isso, o atendimento começa entendendo o material procurado, a necessidade do cliente e a aplicação industrial.</p><Button asChild variant="granule" className="mt-8"><a href={whatsappLink("Olá! Gostaria de conhecer melhor a empresa e consultar materiais.")}>FALE COM A EQUIPE <ArrowUpRight /></a></Button></div>
        </div>
      </section>
      <section className="bg-[#03072f]">
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10"><p className="eyebrow eyebrow-green">ETAPAS DO TRABALHO</p><div className="mt-10 grid gap-px border border-white/10 md:grid-cols-3">{pillars.map(({icon:Icon,title,text})=><article key={title} className="bg-[#0a174e] p-8"><Icon className="h-7 w-7 text-granule"/><h3 className="mt-6 text-2xl">{title}</h3><p className="mt-3 text-sm leading-7 text-white/55">{text}</p></article>)}</div></div>
      </section>
    </>
  );
}
