import { TestBed } from "@angular/core/testing";
import { RouterTestingModule } from "@angular/router/testing";
import { DemosIndiceComponent } from "./demos-indice.component";

describe("DemosIndiceComponent", () => {
  it("lista las 4 demos y aclara que son ficticias", async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule, DemosIndiceComponent],
    }).compileComponents();
    const fixture = TestBed.createComponent(DemosIndiceComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll("app-tarjeta-demo").length).toBe(4);
    expect(el.textContent).toContain("datos ficticios");
  });
});
