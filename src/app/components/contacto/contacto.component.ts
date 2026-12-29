import { Component, OnInit, inject, ChangeDetectionStrategy } from '@angular/core';
import {
  AbstractControl,
  UntypedFormBuilder,
  UntypedFormGroup,
  Validators,
  UntypedFormControl,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import * as moment from 'moment';
import { ContactoService } from 'src/app/services/contacto/contacto.service';
import { NgClass } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-contacto',
  templateUrl: './contacto.component.html',
  styleUrls: ['../../shared/landing-theme.css', './contacto.component.css'],
  imports: [FormsModule, ReactiveFormsModule, NgClass, TranslatePipe],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
})
export class ContactoComponent implements OnInit {
  private formBuilder = inject(UntypedFormBuilder);
  private toastr = inject(ToastrService);
  private contactoService = inject(ContactoService);

  form: UntypedFormGroup = new UntypedFormGroup({
    name: new UntypedFormControl(''),
    email: new UntypedFormControl(''),
    subject: new UntypedFormControl(''),
    message: new UntypedFormControl(''),
  });
  submitted = false;
  enviando = false;

  ngOnInit(): void {
    this.form = this.formBuilder.group({
      name: ['', Validators.required],
      subject: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(30)]],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(200)]],
    });
  }

  get f(): { [key: string]: AbstractControl } {
    return this.form.controls;
  }

  async onSubmit(): Promise<void> {
    if (this.enviando) return;

    this.submitted = true;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toastr.error('Formulario invalido', 'Error');
      return;
    }
    this.enviando = true;
    const formData = {
      ...this.form.getRawValue(),
      fecha: moment().utc().format(),
    };

    try {
      await this.contactoService.enviarFormulario(formData);
      this.toastr.success('Mensaje registrado correctamente en Firebase', 'Aviso');
      this.onReset();
    } catch {
      this.toastr.error('No fue posible guardar su mensaje en Firebase', 'Importante');
    } finally {
      this.enviando = false;
    }
  }

  onReset(): void {
    this.submitted = false;
    this.form.reset();
  }
}
