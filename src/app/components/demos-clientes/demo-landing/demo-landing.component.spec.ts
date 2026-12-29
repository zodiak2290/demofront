import { TestBed } from "@angular/core/testing";
import { ActivatedRoute, convertToParamMap } from "@angular/router";
import { RouterTestingModule } from "@angular/router/testing";
import { of } from "rxjs";
import { DemoLandingComponent } from "./demo-landing.component";

async function crear(slug: string) {
  await TestBed.configureTestingModule({
    imports: [RouterTestingModule, DemoLandingComponent],
    providers: [
      {
        provide: ActivatedRoute,
        useValue: { paramMap: of(convertToParamMap({ slug })) },
      },
    ],
  }).compileComponents();
  const fixture = TestBed.createComponent(DemoLandingComponent);
  fixture.detectChanges();
  return fixture;
}

describe("DemoLandingComponent", () => {
  it("muestra la landing completa de la profesión", async () => {
    const fixture = await crear("barberias");
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain("Barbería El Patrón");
    expect(el.textContent).toContain("datos ficticios");
    expect(el.textContent).toContain("$180 MXN");
    expect(el.querySelector(".demo--barberias")).toBeTruthy();
    expect(el.textContent).toContain("Beneficios que se notan");
    expect(el.textContent).toContain("Preguntas frecuentes");
    expect(el.querySelector(".demo-wa-flotante")).toBeTruthy();
  });

  it("con slug desconocido muestra aviso sin romper", async () => {
    const fixture = await crear("fotografos");
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain("Demo no encontrada");
  });
});
