import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { ContactoComponent } from '../../components/contacto/contacto.component';
import { TranslateModule } from '@ngx-translate/core';
@NgModule({
  declarations: [ContactoComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    TranslateModule,
    //NgxLoadingModule.forRoot({})
  ],
  exports: [CommonModule, ContactoComponent, FormsModule],
})
export class FormulariosModule {}
