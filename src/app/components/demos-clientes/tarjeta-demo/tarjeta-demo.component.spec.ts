import { TestBed } from "@angular/core/testing";
import { RouterTestingModule } from "@angular/router/testing";
import { DEMOS } from "../constantes/demos.constantes";
import { TarjetaDemoComponent } from "./tarjeta-demo.component";

describe("TarjetaDemoComponent", () => {
  it("muestra la profesión y enlaza a su demo", async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule, TarjetaDemoComponent],
    }).compileComponents();
    const fixture = TestBed.createComponent(TarjetaDemoComponent);
    fixture.componentInstance.demo = DEMOS[0];
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain(DEMOS[0].profesion);
    expect(el.querySelector("a")?.getAttribute("href")).toBe(
      "/demos/dentistas",
    );
  });
});
