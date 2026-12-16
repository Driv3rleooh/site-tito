import { createFileRoute } from "@tanstack/react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { Clock, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { materials } from "@/lib/catalog";
import { site, whatsappLink } from "@/lib/site";

const searchSchema = z.object({
  material: z.string().optional().default(""),
});

const formSchema = z.object({
  nome: z.string().min(2, "Informe seu nome."),
  empresa: z.string(),
  email: z.email("Informe um e-mail válido."),
  telefone: z.string().min(8, "Informe um telefone com DDD."),
  material: z.string().min(1, "Selecione o material desejado."),
  quantidade: z.string(),
  mensagem: z.string().min(10, "Descreva a aplicação com pelo menos 10 caracteres."),
});

type FormValues = z.infer<typeof formSchema>;

export const Route = createFileRoute("/contato")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Pedir orçamento — MT Polímeros Granulados" },
      {
        name: "description",
        content:
          "Peça orçamento de matéria-prima plástica granulada. Informe a aplicação e receba ficha técnica, disponibilidade de lote e prazo de entrega.",
      },
      { property: "og:title", content: "Pedir orçamento — MT Polímeros Granulados" },
      {
        property: "og:description",
        content:
          "Manda a aplicação que a gente devolve a especificação, a disponibilidade de lote e o prazo de entrega.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contato,
});

function Contato() {
  const { material: preselected } = Route.useSearch();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nome: "",
      empresa: "",
      email: "",
      telefone: "",
      material: preselected,
      quantidade: "",
      mensagem: "",
    },
  });

  function onSubmit(values: FormValues) {
    toast.success("Pedido de orçamento enviado", {
      description: `Recebemos sua solicitação de ${values.material}. Respondemos em até um dia útil.`,
    });
    form.reset({
      nome: "",
      empresa: "",
      email: "",
      telefone: "",
      material: "",
      quantidade: "",
      mensagem: "",
    });
  }

  return (
    <>
      <section className="border-b border-border bg-ink text-ink-foreground">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 md:py-20">
          <p className="label-mono text-granule">Orçamento</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight sm:text-5xl">
            Manda a aplicação que a gente devolve a especificação
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted">
            Preencha os campos abaixo. Em até um dia útil você recebe ficha técnica,
            disponibilidade de lote e prazo de entrega.
          </p>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[1.3fr_1fr]">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="nome"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nome</FormLabel>
                      <FormControl>
                        <Input placeholder="Seu nome" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="empresa"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Empresa</FormLabel>
                      <FormControl>
                        <Input placeholder="Nome da indústria" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>E-mail</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="voce@empresa.com.br" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="telefone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Telefone</FormLabel>
                      <FormControl>
                        <Input placeholder="(11) 90000-0000" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="material"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Material</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione o material" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {materials.map((material) => (
                            <SelectItem key={material.slug} value={material.name}>
                              {material.name} — {material.fullName}
                            </SelectItem>
                          ))}
                          <SelectItem value="Outro / não sei">Outro / não sei</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="quantidade"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Quantidade estimada</FormLabel>
                      <FormControl>
                        <Input placeholder="Ex.: 2 toneladas/mês" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="mensagem"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Aplicação</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Descreva a peça, o processo de produção e a exigência do material."
                        className="min-h-32"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Quanto mais detalhe sobre a peça e o processo, mais precisa é a especificação.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" variant="granule" size="lg">
                Enviar pedido
                <Send />
              </Button>
            </form>
          </Form>

          <aside className="h-fit space-y-6">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-granule px-5 py-4 text-sm font-semibold text-ink transition-colors hover:bg-granule-deep"
            >
              <MessageCircle className="h-5 w-5" />
              Falar no WhatsApp agora
            </a>

            <div className="rounded-xl border border-border bg-secondary p-7">
              <p className="label-mono text-granule-deep">Contato direto</p>
              <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-granule-deep" />
                <span>{site.phone}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-granule-deep" />
                <a href={`mailto:${site.email}`} className="underline-offset-4 hover:underline">
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-granule-deep" />
                <span>
                  {site.address}
                  <br />
                  {site.city}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-granule-deep" />
                <span>{site.hours}</span>
              </li>
            </ul>

              <p className="mt-7 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">
                Prefere falar por telefone? A equipe técnica atende no número acima e ajuda a
                escolher o grau certo antes do pedido.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
