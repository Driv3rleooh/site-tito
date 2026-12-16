import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { materials } from "@/lib/catalog";
import { hasWhatsapp, site, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Solicite um orçamento | JCG Group Polímeros" },
      { name: "description", content: "Envie sua necessidade de material plástico granulado e solicite uma cotação por quilo." },
    ],
  }),
  component: Contato,
});

function Contato() {
  const [nome,setNome] = useState("");
  const [empresa,setEmpresa] = useState("");
  const [telefone,setTelefone] = useState("");
  const [material,setMaterial] = useState("");
  const [quantidade,setQuantidade] = useState("");
  const [mensagem,setMensagem] = useState("");
  const [configWarning,setConfigWarning] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!hasWhatsapp()) {
      setConfigWarning(true);
      return;
    }
    setConfigWarning(false);
    const text = [
      "Olá! Gostaria de solicitar uma cotação.",
      `Nome: ${nome}`,
      `Empresa: ${empresa || "Não informado"}`,
      `Telefone: ${telefone || "Não informado"}`,
      `Material: ${material}`,
      `Quantidade desejada: ${quantidade || "A combinar"} kg`,
      `Mensagem: ${mensagem || "Sem observações"}`,
    ].join("\n");
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <section className="bg-ink text-ink-foreground"><div className="mx-auto max-w-[1440px] px-5 pb-20 pt-36 md:px-10"><p className="eyebrow eyebrow-green">CONTATO COMERCIAL</p><h1 className="section-title mt-7 max-w-4xl">Vamos conversar sobre sua <em>necessidade?</em></h1><p className="mt-7 max-w-xl text-base leading-8 text-white/60">Preencha os dados e encaminhe sua solicitação diretamente para nossa equipe pelo WhatsApp.</p></div></section>
      <section className="bg-[#0a174e]"><div className="mx-auto grid max-w-[1440px] gap-14 px-5 py-20 md:px-10 lg:grid-cols-[1.2fr_.8fr]">
        <form onSubmit={submit} className="space-y-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="form-label">Seu nome<Input required value={nome} onChange={e=>setNome(e.target.value)} placeholder="Como podemos chamar você?" className="form-input"/></label>
            <label className="form-label">Empresa<Input value={empresa} onChange={e=>setEmpresa(e.target.value)} placeholder="Nome da empresa" className="form-input"/></label>
            <label className="form-label">Telefone<Input value={telefone} onChange={e=>setTelefone(e.target.value)} placeholder="DDD + telefone" className="form-input"/></label>
            <label className="form-label">Material de interesse<select required value={material} onChange={e=>setMaterial(e.target.value)} className="form-input"><option value="">Selecione o material</option>{materials.map(m=><option key={m.slug} value={m.name}>{m.name} — {m.fullName}</option>)}<option value="Outro / não sei">Outro / não sei</option></select></label>
            <label className="form-label sm:col-span-2">Quantidade desejada (kg)<Input inputMode="decimal" value={quantidade} onChange={e=>setQuantidade(e.target.value)} placeholder="Ex.: 500" className="form-input"/></label>
          </div>
          <label className="form-label block">Mensagem<Textarea value={mensagem} onChange={e=>setMensagem(e.target.value)} placeholder="Conte um pouco sobre a aplicação ou especificação desejada." className="form-input min-h-32"/></label>
          <Button type="submit" variant="granule" size="lg" className="min-h-14 px-8"><MessageCircle/> ENCAMINHAR PELO WHATSAPP <ArrowUpRight/></Button>
          <p className="text-xs text-white/40">Ao enviar, o WhatsApp será aberto com os dados preenchidos para você confirmar o envio.</p>
          {configWarning && <p role="alert" className="border border-[#1685bd]/40 bg-[#1685bd]/10 p-4 text-sm text-[#b8eaff]">O número oficial do WhatsApp ainda precisa ser configurado pela empresa. O formulário está pronto, mas o envio ficará disponível assim que esse dado for preenchido na configuração do site.</p>}
        </form>
        <aside className="space-y-7">
          <div className="border border-white/15 bg-[#0e205f] p-8"><MapPin className="h-6 w-6 text-granule"/><h2 className="mt-5 text-2xl">Onde estamos</h2><p className="mt-3 text-sm leading-7 text-white/55">{site.address || "Consulte nossa localização pelo mapa."}{site.city ? ` · ${site.city}` : ""}</p><a href={site.mapsUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-granule">ABRIR NO GOOGLE MAPS <ArrowUpRight/></a></div>
          <div className="border border-white/15 p-8"><p className="eyebrow eyebrow-green">ATENDIMENTO DIRETO</p><h3 className="mt-4 text-2xl">Prefere conversar?</h3><p className="mt-3 text-sm leading-7 text-white/55">Entre em contato para consultar materiais, disponibilidade e valores por quilo.</p><Button asChild variant="granule" className="mt-6"><a href={whatsappLink()}><MessageCircle/> FALAR NO WHATSAPP</a></Button></div>
        </aside>
      </div></section>
    </>
  );
}
