import { Injectable, signal, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { LANGUAGES } from 'src/app/enums/languages.enum';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private translate = inject(TranslateService);

  readonly lang = signal<LANGUAGES>(LANGUAGES.SPANISH);

  init() {
    const save = localStorage.getItem('language') as LANGUAGES | null;

    if (save && Object.values(LANGUAGES).includes(save)) {
      this.setLang(save as LANGUAGES);
    } else {
      this.setLang(LANGUAGES.SPANISH);
    }
  }

  toggleLanguage() {
    const actual = this.lang();
    this.lang.set(actual === LANGUAGES.ENGLISH ? LANGUAGES.SPANISH : LANGUAGES.ENGLISH);
  }

  setLang(newLang: LANGUAGES) {
    this.lang.set(newLang);
    this.implementLang(newLang);

    localStorage.setItem('language', newLang);
  }

  implementLang(lang) {
    this.translate.use(lang);
  }

  getLang(): LANGUAGES {
    return this.lang();
  }
}
