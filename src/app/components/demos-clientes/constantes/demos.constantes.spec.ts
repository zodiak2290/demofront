import { DEMOS, buscarDemo } from "./demos.constantes";

describe("DEMOS", () => {
  it("trae 4 profesiones con slugs únicos", () => {
    expect(DEMOS.length).toBe(4);
    expect(new Set(DEMOS.map((demo) => demo.slug)).size).toBe(4);
  });

  it("cada demo trae servicios, precios y testimonios de ejemplo", () => {
    for (const demo of DEMOS) {
      expect(demo.servicios.length).toBeGreaterThan(0);
      expect(demo.testimonios.length).toBeGreaterThan(0);
      expect(demo.whatsappEjemplo).toContain("wa.me/529510000000");
      expect(demo.beneficios.length).toBeGreaterThan(2);
      expect(demo.estadisticas.length).toBe(4);
      expect(demo.galeria.length).toBeGreaterThan(2);
      expect(demo.proceso.length).toBeGreaterThan(2);
      expect(demo.faq.length).toBeGreaterThan(1);
    }
  });

  it("buscarDemo encuentra por slug y devuelve undefined si no existe", () => {
    expect(buscarDemo("dentistas")?.negocio).toContain("Dental");
    expect(buscarDemo("fotografos")).toBeUndefined();
    expect(buscarDemo(null)).toBeUndefined();
  });
});
