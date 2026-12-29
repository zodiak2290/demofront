import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DemoLanding } from '../interfaces/demo-landing.interface';

@Component({
  selector: 'app-tarjeta-demo',
  imports: [RouterModule],
  standalone: true,
  templateUrl: './tarjeta-demo.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./tarjeta-demo.component.css'],
})
export class TarjetaDemoComponent {
  @Input({ required: true }) demo!: DemoLanding;
}
