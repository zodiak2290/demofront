import { NgModule } from '@angular/core';
import { SeccionHabilidadesComponent } from './components/seccion-habilidades/seccion-habilidades.component';

import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  imports: [CommonModule, TranslateModule, SeccionHabilidadesComponent],
  exports: [SeccionHabilidadesComponent, TranslateModule],
})
export class GraficosModule {}
