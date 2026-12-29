import { TestBed } from "@angular/core/testing";
import { RouterTestingModule } from "@angular/router/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SeccionDemosComponent } from "./seccion-demos.component";

describe("SeccionDemosComponent", () => {
  it("muestra las 4 tarjetas de demo", async () => {
    await TestBed.configureTestingModule({
      imports: [
        RouterTestingModule,
        TranslateModule.forRoot(),
        SeccionDemosComponent,
      ],
    }).compileComponents();
    const fixture = TestBed.createComponent(SeccionDemosComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll("app-tarjeta-demo").length).toBe(4);
  });
});
