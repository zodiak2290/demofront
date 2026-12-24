import { NgModule } from '@angular/core';
import { SeccionHabilidadesComponent } from './components/seccion-habilidades/seccion-habilidades.component';

import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  declarations: [SeccionHabilidadesComponent],
  imports: [CommonModule, TranslateModule],
  exports: [SeccionHabilidadesComponent, TranslateModule],
})
export class GraficosModule {}
