import {
  ChangeDetectorRef,
  Component,
  effect,
  EffectRef,
  inject,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../services/user/user.service';
import { TranslateService, TranslatePipe } from '@ngx-translate/core';
import { FeedVue } from '../../modelos/FeedVue/feed-vue';
import { LANGUAGES } from 'src/app/enums/languages.enum';
import { FormsModule } from '@angular/forms';
import { NgIf, NgFor } from '@angular/common';

@Component({
  selector: 'app-top-bar',
  templateUrl: './top-bar.component.html',
  styleUrls: ['./top-bar.component.css'],
  imports: [FormsModule, NgIf, NgFor, RouterLink, TranslatePipe],
})
export class TopBarComponent {
  public activeLang = LANGUAGES.SPANISH;
  feed: FeedVue;
  items: any[];
  private userService = inject(UserService);
  userSignal = this.userService.userSignal;
  private router = inject(Router);
  data!: Record<string, any>;
  name: string = 'undefined';

  constructor(private translate: TranslateService) {
    this.translate.setDefaultLang(this.activeLang);
    this.translate.use(this.activeLang);

    effect(() => {
      this.data = this.userService.infoUser();
      if (this.data && this.data.hasOwnProperty('nombre')) {
        this.name = this.data.nombre;
      }
    });
  }

  async logout() {
    await this.userService.logout();
    this.router.navigate(['/home']);
  }

  login() {
    this.router.navigate(['/login']);
  }
}
