import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { TranslateModule } from '@ngx-translate/core';
import { LANGUAGES } from 'src/app/enums/languages.enum';
import { LanguageService } from 'src/app/services/language/language.service';
import { BotonChatFlotanteComponent } from './boton-chat-flotante.component';

describe('BotonChatFlotanteComponent', () => {
  let fixture: ComponentFixture<BotonChatFlotanteComponent>;
  let language: LanguageService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        BotonChatFlotanteComponent,
        RouterTestingModule,
        TranslateModule.forRoot(),
      ],
    }).compileComponents();
    language = TestBed.inject(LanguageService);
    fixture = TestBed.createComponent(BotonChatFlotanteComponent);
  });

  it('should link to /home with Spanish text by default', () => {
    language.lang.set(LANGUAGES.SPANISH);
    fixture.detectChanges();
    const enlace: HTMLAnchorElement =
      fixture.nativeElement.querySelector('a.boton-chat');
    expect(enlace).toBeTruthy();
    expect(enlace.getAttribute('href')).toBe('/home');
    expect(enlace.textContent).toContain('Pregúntale a mi IA');
  });

  it('should switch to English text with the language', () => {
    language.lang.set(LANGUAGES.ENGLISH);
    fixture.detectChanges();
    const enlace: HTMLAnchorElement =
      fixture.nativeElement.querySelector('a.boton-chat');
    expect(enlace.textContent).toContain('Ask my AI');
  });
});
