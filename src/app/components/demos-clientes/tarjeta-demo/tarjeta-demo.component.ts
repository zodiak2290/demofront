import { Component, Input } from "@angular/core";
import { RouterModule } from "@angular/router";
import { DemoLanding } from "../interfaces/demo-landing.interface";

@Component({
  selector: "app-tarjeta-demo",
  imports: [RouterModule],
  standalone: true,
  templateUrl: "./tarjeta-demo.component.html",
  styleUrls: ["./tarjeta-demo.component.css"],
})
export class TarjetaDemoComponent {
  @Input({ required: true }) demo!: DemoLanding;
}
