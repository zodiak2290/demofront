import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DEMOS } from '../constantes/demos.constantes';
import { TarjetaDemoComponent } from '../tarjeta-demo/tarjeta-demo.component';

@Component({
  selector: 'app-demos-indice',
  imports: [RouterModule, TarjetaDemoComponent],
  standalone: true,
  templateUrl: './demos-indice.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./demos-indice.component.css'],
})
export class DemosIndiceComponent {
  demos = DEMOS;
}
