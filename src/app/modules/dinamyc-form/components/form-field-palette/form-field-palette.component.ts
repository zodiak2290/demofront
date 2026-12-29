import { CdkDragDrop, DragDropModule } from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  HostListener,
  Input,
  OnInit,
  Output,
  inject,
  ChangeDetectionStrategy,
} from '@angular/core';
import { FormField } from '../../interfaces/form.-field.interface';
import { TranslateModule } from '@ngx-translate/core';
import { MobileDetectorService } from 'src/app/services/mobile-detector/mobile-detector.service';

@Component({
  selector: 'app-form-field-palette',
  imports: [CommonModule, DragDropModule, TranslateModule],
  templateUrl: './form-field-palette.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./form-field-palette.component.css'],
})
export class FormFieldPaletteComponent {
  private mobileService = inject(MobileDetectorService);

  @Input() elements: FormField[] = [];
  @Input() connectedDropListIds: string[] = [];
  @Output() dropped = new EventEmitter<CdkDragDrop<FormField[]>>();

  get isMobile(): boolean {
    return this.mobileService.isMobile;
  }
}
