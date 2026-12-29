import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  inject,
  ChangeDetectionStrategy,
} from '@angular/core';
import { FormField } from '../../interfaces/form.-field.interface';
import { FormsModule } from '@angular/forms';

import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-form-element',
  imports: [FormsModule, TranslateModule],
  templateUrl: './form-element.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './form-element.component.css',
})
export class FormElementComponent implements OnInit {
  private translate = inject(TranslateService);

  @Input() element!: FormField;
  @Input() index!: number;
  @Output() edit = new EventEmitter<FormField>();
  @Output() remove = new EventEmitter<number>();

  ngOnInit() {
    this.element.placeholder =
      this.element.placeholder || this.translate.instant(this.element.label);
  }
}
