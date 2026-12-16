import { describe, expect, it } from "vitest";

import { materials } from "@/lib/catalog";
import { site, whatsappLink } from "@/lib/site";

describe("Catálogo MT Polímeros", () => {
  it("só lista famílias de polietileno, polipropileno e reciclados", () => {
    const families = [...new Set(materials.map((material) => material.family))].sort();

    expect(families).toEqual(["Polietileno", "Polipropileno", "Reciclados"]);
  });

  it("tem pelo menos uma linha reciclada e uma linha virgem", () => {
    expect(materials.some((material) => material.recycled)).toBe(true);
    expect(materials.some((material) => !material.recycled)).toBe(true);
  });

  it("monta o link do WhatsApp com o número e a mensagem", () => {
    expect(whatsappLink("Olá!")).toBe(`https://wa.me/${site.whatsappNumber}?text=Ol%C3%A1!`);
  });
});
