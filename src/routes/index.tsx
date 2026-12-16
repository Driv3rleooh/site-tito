import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, Eye, Factory, Goal, Layers3, Lightbulb, Recycle, ShieldCheck, Sparkles } from "lucide-react";
import { useEffect } from "react";

import productionVideo from "@/assets/jcg-producao.mp4.asset.json";
import productionPoster from "@/assets/jcg-producao-capa.jpg.asset.json";

import { Button } from "@/components/ui/button";
import { materials } from "@/lib/catalog";
import { site, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "JCG Group Polímeros | Transformação e granulação de plásticos" },
      { name: "description", content: "Processamento, extrusão e fornecimento de materiais plásticos granulados. Consulte disponibilidade e solicite uma cotação por quilo." },
      { property: "og:title", content: "JCG Group Polímeros | Transformação de polímeros" },
      { property: "og:description", content: "Tecnologia, extrusão e granulação de materiais plásticos para diferentes aplicações industriais." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const processSteps = [
  { number: "01", title: "Seleção e preparação", text: "O material é selecionado e preparado de acordo com suas características e com a necessidade do processo." },
  { number: "02", title: "Aquecimento e processamento", text: "O polímero passa pelo processamento térmico adequado à sua transformação." },
  { number: "03", title: "Extrusão", text: "O material processado segue pela etapa de extrusão, formando filamentos contínuos." },
  { number: "04", title: "Resfriamento e granulação", text: "Após o resfriamento, o material é transformado em grânulos para comercialização e uso industrial." },
];

const applications = [
  "Indústrias de transformação plástica",
  "Fabricantes de peças e componentes",
  "Empresas de injeção plástica",
  "Empresas de extrusão",
  "Fabricantes de embalagens",
  "Indústrias de utilidades plásticas",
];

function Index() {
  useEffect(() => {
    let frame = 0;
    const update = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const progress = max > 0 ? window.scrollY / max : 0;
        document.documentElement.style.setProperty("--page-progress", String(progress));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="industrial-page">
      <div className="scroll-progress" aria-hidden="true" />
      <section className="hero-cinema" id="inicio">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-grain-orbit" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
        <div className="hero-vignette" aria-hidden="true" />
        <div className="relative z-10 mx-auto flex min-h-[min(900px,calc(100svh-76px))] w-full max-w-[1440px] items-center px-5 pb-24 pt-28 md:px-10 md:pb-32">
          <div className="max-w-[850px]">
            <p className="eyebrow eyebrow-green"><span className="eyebrow-line" /> SEJA BEM-VINDO À JCG GROUP POLÍMEROS</p>
            <h1 className="hero-title mt-7">A matéria-prima certa para acompanhar a sua <em>produção.</em></h1>
            <p className="mt-7 max-w-[650px] text-base leading-8 text-white/65 md:text-xl md:leading-9">
              Na JCG Group Polímeros, você encontra atendimento próximo e materiais granulados para diferentes aplicações industriais. Conte com nossa equipe para entender sua necessidade e ajudar a encontrar a melhor opção.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="granule" size="lg" className="min-h-14 px-7 text-xs tracking-[.12em]">
                <a href={whatsappLink("Olá! Gostaria de solicitar um orçamento de materiais plásticos granulados.")}>SOLICITAR ORÇAMENTO <ArrowUpRight /></a>
              </Button>
              <Button asChild variant="outlineInk" size="lg" className="min-h-14 px-7 text-xs tracking-[.12em]">
                <a href="#materiais">CONHECER MATERIAIS <ArrowDown /></a>
              </Button>
            </div>
          </div>
          <div className="hero-index hidden xl:block"><span>JCG / POLÍMEROS</span><span>TRANSFORMAÇÃO DE MATERIAIS</span><span>BRASIL · {site.name.toUpperCase()}</span></div>
        </div>
        <a href="#empresa" className="hero-scroll"><span className="hero-scroll-line" /> EXPLORE NOSSA ESTRUTURA</a>
        <div className="hero-bottom-rule"><span>01 / 05</span><span>MATÉRIA-PRIMA PARA A INDÚSTRIA</span></div>
      </section>

      <section id="producao" className="jcg-production-hero relative isolate overflow-hidden">
        <div className="jcg-production-ambient" aria-hidden="true" />
        <div className="section-number">01 — NOSSA PRODUÇÃO</div>
        <div className="relative z-10 mx-auto grid min-h-[660px] max-w-[1440px] items-center gap-14 px-5 py-24 md:min-h-[720px] md:px-10 md:py-32 lg:grid-cols-[1.05fr_.95fr] lg:gap-20">
          <div className="max-w-3xl">
            <p className="eyebrow eyebrow-green"><span className="eyebrow-line" /> POR DENTRO DA JCG</p>
            <h2 className="section-title mt-6 max-w-3xl">Tecnologia, cuidado e transformação em <em>movimento.</em></h2>
            <p className="mt-7 max-w-2xl text-base leading-8 text-white/85 md:text-lg">Conheça de perto nossa rotina industrial e descubra como a JCG Group Polímeros transforma materiais em soluções para diferentes processos produtivos.</p>
            <div className="mt-10">
              <a href={whatsappLink("Olá! Gostaria de conhecer melhor os serviços e a produção da JCG Group Polímeros.")} className="jcg-whatsapp-cta">
                <span className="jcg-whatsapp-icon" aria-hidden="true">◉</span>
                CONVERSE COM NOSSA EQUIPE <ArrowUpRight className="h-5 w-5" />
              </a>
            </div>
            <p className="mt-5 text-xs tracking-wide text-white/60">Extrusão • Industrialização • Soluções em polímeros</p>
          </div>
          <figure className="jcg-production-reel">
            <div className="jcg-production-reel-frame">
              <video className="jcg-production-reel-video" autoPlay muted loop playsInline preload="metadata" poster={productionPoster.url} aria-label="Vídeo da produção da JCG Group Polímeros">
                <source src={productionVideo.url} type="video/mp4" />
              </video>
            </div>
            <figcaption className="jcg-production-reel-caption"><span>JCG / PRODUÇÃO REAL</span><span>EXTRUSÃO • GRANULAÇÃO</span></figcaption>
          </figure>
        </div>
        <div className="jcg-video-caption"><span>JCG GROUP POLÍMEROS</span><span>PRODUÇÃO REAL / PROCESSOS / MATERIAIS</span></div>
      </section>

      <section id="empresa" className="section-dark relative overflow-hidden">
        <div className="section-number">01 — A EMPRESA</div>
        <div className="mx-auto grid max-w-[1440px] gap-14 px-5 py-24 md:px-10 md:py-36 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow eyebrow-green">ENGENHARIA DE MATERIAIS</p>
            <h2 className="section-title mt-6">Experiência e tecnologia em <em>transformação</em> de polímeros.</h2>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/60">
              A JCG atua no setor industrial com processos de extrusão e serviços de industrialização. Com foco em qualidade, eficiência e inovação, desenvolve soluções produtivas sob medida para diferentes segmentos do mercado.
            </p>
            <p className="mt-5 max-w-xl text-base leading-8 text-white/60">
              Nosso trabalho é guiado pelo compromisso com cada cliente e pela busca de soluções que contribuam para o crescimento e a eficiência de sua produção.
            </p>
            <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 border-b border-granule/50 pb-2 pt-8 text-xs font-semibold tracking-[.12em] text-granule hover:text-white">
              VER REFERÊNCIA DE LOCALIZAÇÃO <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
          <div className="industrial-image-frame">
            <img src="/images/hero-granulados.jpg" alt="Detalhe de materiais granulados em ambiente industrial" loading="lazy" />
            <div className="image-frame-caption"><span>JCG / PROCESS</span><span>POLYMER TRANSFORMATION</span></div>
            <div className="image-frame-stamp"><Factory /><span>PROCESSO<br />INDUSTRIAL</span></div>
          </div>
        </div>
      </section>

      
      <section id="missao-visao-valores" className="section-jcg-values relative overflow-hidden">
        <div className="section-number">02 — NOSSA ESSÊNCIA</div>
        <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
          <div className="max-w-3xl">
            <p className="eyebrow eyebrow-green">O QUE NOS MOVE</p>
            <h2 className="section-title mt-6">Princípios que orientam cada <em>parceria.</em></h2>
          </div>
          <div className="jcg-values-grid mt-14">
            <article className="jcg-value-card">
              <Goal className="h-8 w-8 text-granule" />
              <span className="label-mono mt-7 text-granule">NOSSA MISSÃO</span>
              <h3>Qualidade, eficiência e compromisso.</h3>
              <p>Oferecer soluções industriais com qualidade, eficiência e compromisso, contribuindo para o crescimento dos clientes.</p>
            </article>
            <article className="jcg-value-card">
              <Eye className="h-8 w-8 text-granule" />
              <span className="label-mono mt-7 text-granule">NOSSA VISÃO</span>
              <h3>Ser referência no setor.</h3>
              <p>Ser referência no mercado de extrusão e industrialização, reconhecida pela excelência e confiabilidade.</p>
            </article>
            <article className="jcg-value-card">
              <Lightbulb className="h-8 w-8 text-granule" />
              <span className="label-mono mt-7 text-granule">NOSSOS VALORES</span>
              <h3>Atitudes que fazem a diferença.</h3>
              <ul><li>Qualidade nos processos</li><li>Compromisso com o cliente</li><li>Ética e transparência</li><li>Inovação</li><li>Responsabilidade</li></ul>
            </article>
          </div>
        </div>
      </section>

      <section id="servicos-industriais" className="section-jcg-services relative overflow-hidden">
        <div className="section-number">03 — SOLUÇÕES INDUSTRIAIS</div>
        <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
          <div className="max-w-3xl">
            <p className="eyebrow eyebrow-green">EXTRUSÃO E INDUSTRIALIZAÇÃO</p>
            <h2 className="section-title mt-6">Processos que transformam <em>possibilidades em produtos.</em></h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/65">A JCG oferece soluções industriais voltadas à transformação de materiais e ao apoio das operações de seus clientes.</p>
          </div>
          <div className="grid gap-5 mt-14 lg:grid-cols-2">
            <article className="jcg-service-card">
              <div className="flex items-center justify-between gap-4"><span className="label-mono text-granule">01 / PROCESSO</span><Factory className="h-8 w-8 text-granule" /></div>
              <h3>Extrusão</h3>
              <p>A extrusão é um processo industrial utilizado para moldar materiais por meio da passagem em uma matriz, criando produtos com formato contínuo e qualidade.</p>
              <h4>Benefícios do processo</h4>
              <ul><li>Precisão nas peças</li><li>Padronização</li><li>Alta produtividade</li><li>Redução de desperdícios</li></ul>
            </article>
            <article className="jcg-service-card">
              <div className="flex items-center justify-between gap-4"><span className="label-mono text-granule">02 / SERVIÇO</span><Layers3 className="h-8 w-8 text-granule" /></div>
              <h3>Serviços de industrialização</h3>
              <p>Transformação de matéria-prima ou produtos semiacabados fornecidos pelos clientes em produtos finais.</p>
              <h4>Benefícios para sua operação</h4>
              <ul><li>Redução de custos operacionais</li><li>Ganho de escala produtiva</li><li>Foco no negócio principal</li><li>Agilidade na produção</li></ul>
            </article>
          </div>
        </div>
      </section>




      <section id="processo" className="section-process relative overflow-hidden">
        <div className="process-backdrop" aria-hidden="true" />
        <div className="section-number">02 — PROCESSO</div>
        <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-36">
          <div className="max-w-3xl">
            <p className="eyebrow eyebrow-green">DO MATERIAL AO GRÂNULO</p>
            <h2 className="section-title mt-6">Da transformação ao grânulo. <em>Tecnologia</em> em cada etapa.</h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/60">Uma sequência de etapas industriais que prepara, transforma e dá nova forma ao material plástico.</p>
          </div>
          <div className="process-track mt-16 grid gap-0 md:grid-cols-4">
            {processSteps.map((step) => (
              <article key={step.number} className="process-step">
                <span className="process-step-number">{step.number}</span>
                <span className="process-step-dot" />
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
          <div className="process-visual mt-20">
            <div className="process-visual-glow" />
            <div className="process-visual-copy"><span className="eyebrow eyebrow-green">CONTROLE E TRANSFORMAÇÃO</span><p>O caminho do polímero<br /><em>em uma nova forma.</em></p></div>
            <div className="process-pellets" aria-hidden="true">{Array.from({length: 48}, (_, i) => <i key={i} style={{left: `${(i * 37) % 97}%`, top: `${(i * 61) % 91}%`, transform: `rotate(${i * 17}deg)`}} />)}</div>
            <div className="process-visual-code">MATERIAL / EXTRUSÃO / GRANULAÇÃO</div>
          </div>
        </div>
      </section>

      <section id="materiais" className="section-materials relative overflow-hidden">
        <div className="section-number">03 — PORTFÓLIO</div>
        <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-36">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="eyebrow eyebrow-green">MATÉRIA-PRIMA PARA A INDÚSTRIA</p>
              <h2 className="section-title mt-6">Matéria-prima para <em>diferentes aplicações</em> industriais.</h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-white/55">Conheça algumas famílias de polímeros e consulte a disponibilidade, especificação e valor por quilo.</p>
          </div>
          <div className="materials-showcase mt-16">
            <div className="materials-photo"><img src="/images/granulados-cores.jpg" alt="Grânulos plásticos em diferentes cores e texturas" loading="lazy" /><div className="materials-photo-label">POLYMER / GRANULES</div></div>
            <div className="materials-grid">
              {materials.map((material, index) => (
                <article key={material.slug} className="material-tile">
                  <span className="material-tile-index">0{index + 1} / MATERIAL</span>
                  <h3>{material.name}</h3>
                  <p className="material-full-name">{material.fullName}</p>
                  <p className="material-summary">{material.summary}</p>
                  <a href={whatsappLink(`Olá! Gostaria de consultar a disponibilidade e o valor por kg do material ${material.name}.`)} className="material-link">CONSULTAR DISPONIBILIDADE <ArrowUpRight /></a>
                </article>
              ))}
            </div>
          </div>
          <p className="mt-8 text-xs tracking-wide text-white/40">A disponibilidade dos materiais é confirmada mediante consulta.</p>
        </div>
      </section>

      <section className="section-quality relative overflow-hidden">
        <div className="quality-image" aria-hidden="true" />
        <div className="mx-auto grid min-h-[640px] max-w-[1440px] items-center gap-12 px-5 py-24 md:px-10 lg:grid-cols-[1fr_.8fr]">
          <div className="relative z-10 max-w-2xl">
            <p className="eyebrow eyebrow-green">ATENÇÃO A CADA MATERIAL</p>
            <h2 className="section-title mt-6">Qualidade que começa na <em>matéria-prima.</em></h2>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/65">Cada material possui características próprias e aplicações específicas. Nosso objetivo é oferecer materiais granulados para atender às necessidades de transformação da indústria.</p>
          </div>
          <div className="quality-points">
            <div><ShieldCheck /><span><b>Características específicas</b><small>Cada polímero possui propriedades e usos próprios.</small></span></div>
            <div><Layers3 /><span><b>Consulta por aplicação</b><small>Converse com a equipe sobre o processo e a peça.</small></span></div>
            <div><Recycle /><span><b>Opções de materiais</b><small>Consulte as categorias e a disponibilidade atual.</small></span></div>
          </div>
        </div>
      </section>

      <section id="aplicacoes" className="section-dark">
        <div className="section-number">04 — APLICAÇÕES</div>
        <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
          <div className="max-w-3xl">
            <p className="eyebrow eyebrow-green">PARCERIA COM A INDÚSTRIA</p>
            <h2 className="section-title mt-6">Soluções para quem transforma plástico em <em>novos produtos.</em></h2>
          </div>
          <div className="applications-grid mt-14">
            {applications.map((item, i) => <div className="application-item" key={item}><span>0{i+1}</span><p>{item}</p><ArrowUpRight /></div>)}
          </div>
        </div>
      </section>

      <section className="section-supply">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="eyebrow eyebrow-green">FORNECIMENTO E COMERCIALIZAÇÃO</p>
            <h2 className="section-title mt-6">Seu próximo fornecimento começa com uma <em>conversa.</em></h2>
            <p className="mt-6 max-w-lg text-base leading-8 text-white/60">Os materiais são comercializados por quilo. Entre em contato para alinhar o material, a quantidade e as condições comerciais.</p>
            <Button asChild variant="granule" size="lg" className="mt-9 min-h-14 px-7"><a href={whatsappLink("Olá! Quero consultar valores por kg e disponibilidade de materiais granulados.")}>CONSULTAR VALORES E DISPONIBILIDADE <ArrowUpRight /></a></Button>
          </div>
          <ol className="supply-list">
            {["Você informa qual material procura","A equipe consulta a disponibilidade","São alinhadas as quantidades e condições","Você recebe uma cotação","Após a negociação, combinamos o fornecimento"].map((step, i) => <li key={step}><span>0{i+1}</span><p>{step}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="section-cta">
        <div className="cta-pellet-field" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-[1100px] px-5 py-28 text-center md:py-40">
          <p className="eyebrow eyebrow-green justify-center">VAMOS CONVERSAR?</p>
          <h2 className="cta-title mt-7">Precisando de matéria-prima para sua <em>produção?</em></h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-white/65">Fale com nossa equipe, consulte os materiais disponíveis e solicite uma cotação.</p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild variant="granule" size="lg" className="min-h-14 px-8"><a href={whatsappLink("Olá! Gostaria de falar com um especialista e solicitar uma cotação.")}>FALAR COM UM ESPECIALISTA <ArrowUpRight /></a></Button>
            <Button asChild variant="outlineInk" size="lg" className="min-h-14 px-8"><a href="#materiais">CONSULTAR MATERIAIS <ArrowDown /></a></Button>
          </div>
        </div>
      </section>

      <section id="contato" className="section-dark">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-[1fr_.8fr]">
          <div>
            <p className="eyebrow eyebrow-green">CONTATO E LOCALIZAÇÃO</p>
            <h2 className="section-title mt-6">Vamos conversar sobre sua <em>necessidade?</em></h2>
            <p className="mt-6 max-w-lg text-base leading-8 text-white/60">Conte qual material procura e a quantidade desejada. Nossa equipe poderá orientar a consulta de disponibilidade e cotação.</p>
            <div className="mt-10 space-y-5 text-sm text-white/65">
              {site.phone && <p>Telefone: {site.phone}</p>}
              {site.email && <p>E-mail: {site.email}</p>}
              <p>{site.address || "Endereço: informação a confirmar"}{site.city ? ` · ${site.city}` : ""}</p>
            </div>
            <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-granule">ABRIR LOCALIZAÇÃO NO GOOGLE MAPS <ArrowUpRight /></a>
          </div>
          <div className="contact-panel">
            <Sparkles className="h-6 w-6 text-granule" />
            <h3>Solicite uma cotação</h3>
            <p>Informe o material e a quantidade para iniciar o atendimento.</p>
            <Button asChild variant="granule" size="lg" className="mt-7 w-full min-h-14"><Link to="/contato">PREENCHER SOLICITAÇÃO <ArrowRight /></Link></Button>
            <a href={whatsappLink()} className="mt-5 block text-center text-xs tracking-widest text-white/55 hover:text-granule">OU CONVERSAR DIRETAMENTE PELO WHATSAPP</a>
          </div>
        </div>
      </section>
    </div>
  );
}
