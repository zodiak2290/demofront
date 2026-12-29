import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-seccion-idiomas',
  templateUrl: './seccion-idiomas.component.html',
  styleUrls: ['./seccion-idiomas.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [TranslatePipe],
})
export class SeccionIdiomasComponent {}
