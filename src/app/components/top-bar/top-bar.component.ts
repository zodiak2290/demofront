import { Component, computed, inject, ChangeDetectionStrategy } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../services/user/user.service';
import { TranslateService, TranslatePipe } from '@ngx-translate/core';
import { FeedVue } from '../../modelos/FeedVue/feed-vue';
import { LANGUAGES } from 'src/app/enums/languages.enum';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-top-bar',
  templateUrl: './top-bar.component.html',
  styleUrls: ['./top-bar.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [FormsModule, RouterLink, TranslatePipe],
})
export class TopBarComponent {
  private translate = inject(TranslateService);

  public activeLang = LANGUAGES.SPANISH;
  feed: FeedVue;
  items: any[];
  private userService = inject(UserService);
  userSignal = this.userService.userSignal;
  private router = inject(Router);
  private nameSignal = computed(() => {
    const data = this.userService.infoUser();
    return data && Object.hasOwn(data, 'nombre') ? data.nombre : 'undefined';
  });

  get name(): string {
    return this.nameSignal();
  }

  constructor() {
    this.translate.setDefaultLang(this.activeLang);
    this.translate.use(this.activeLang);
  }

  async logout() {
    await this.userService.logout();
    this.router.navigate(['/home']);
  }

  login() {
    this.router.navigate(['/login']);
  }
}
