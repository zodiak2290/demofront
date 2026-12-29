import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { DatosPersonalesComponent } from '../datos-personales/datos-personales.component';
import { RedesSocialesComponent } from '../redes-sociales/redes-sociales.component';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [DatosPersonalesComponent, RedesSocialesComponent],
})
export class ProfileComponent {}
