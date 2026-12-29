import { Component, ChangeDetectionStrategy } from '@angular/core';

import { DinamycFormBuilderComponent } from 'src/app/modules/dinamyc-form/components/dinamyc-form-builder/dinamyc-form-builder.component';
@Component({
  selector: 'app-dinamyc-form-view',
  imports: [DinamycFormBuilderComponent],
  templateUrl: './dinamyc-form-view.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./dinamyc-form-view.component.css'],
})
export class DinamycFormViewComponent {}
