import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { DEMOS } from '../constantes/demos.constantes';
import { TarjetaDemoComponent } from '../tarjeta-demo/tarjeta-demo.component';

@Component({
  selector: 'app-seccion-demos',
  imports: [RouterModule, TranslateModule, TarjetaDemoComponent],
  standalone: true,
  templateUrl: './seccion-demos.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./seccion-demos.component.css'],
})
export class SeccionDemosComponent {
  demos = DEMOS;
}
