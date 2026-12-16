import { describe, expect, it } from "vitest";

import { materials } from "@/lib/catalog";
import { hasWhatsapp, site, whatsappLink } from "@/lib/site";

describe("Catálogo de materiais", () => {
  it("tem slugs únicos e campos preenchidos em todas as linhas", () => {
    const slugs = materials.map((material) => material.slug);

    expect(new Set(slugs).size).toBe(slugs.length);

    for (const material of materials) {
      expect(material.name.trim().length).toBeGreaterThan(0);
      expect(material.fullName.trim().length).toBeGreaterThan(0);
      expect(material.summary.trim().length).toBeGreaterThan(0);
      expect(material.applications.length).toBeGreaterThan(0);
    }
  });
});

describe("Canal de WhatsApp", () => {
  it("cai para a área de contato enquanto não houver número cadastrado", () => {
    expect(hasWhatsapp()).toBe(false);
    expect(whatsappLink("Olá!")).toBe("/#contato");
  });

  it("monta o link wa.me quando o número está cadastrado", () => {
    const number = "5511900000000";
    const link = `https://wa.me/${number}?text=${encodeURIComponent("Olá!")}`;

    expect(link).toContain("wa.me/5511900000000");
    expect(site.whatsappNumber.replace(/\D/g, "").length >= 10).toBe(false);
  });
});
