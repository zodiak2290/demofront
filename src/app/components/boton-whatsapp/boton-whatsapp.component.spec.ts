import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslateModule } from '@ngx-translate/core';
import { LANGUAGES } from 'src/app/enums/languages.enum';
import { LanguageService } from 'src/app/services/language/language.service';
import { BotonWhatsappComponent } from './boton-whatsapp.component';

describe('BotonWhatsappComponent', () => {
  let fixture: ComponentFixture<BotonWhatsappComponent>;
  let language: LanguageService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BotonWhatsappComponent, TranslateModule.forRoot()],
    }).compileComponents();
    language = TestBed.inject(LanguageService);
    fixture = TestBed.createComponent(BotonWhatsappComponent);
  });

  it('should link to WhatsApp with a prefilled Spanish message', () => {
    language.lang.set(LANGUAGES.SPANISH);
    fixture.detectChanges();
    const enlace: HTMLAnchorElement =
      fixture.nativeElement.querySelector('a.boton-whatsapp');
    expect(enlace).toBeTruthy();
    expect(enlace.getAttribute('href')).toBe(
      'https://wa.me/529511942111?text=' +
        'Hola%20Alberto%2C%20vi%20tu%20portafolio%20y%20quiero%20contactarte.',
    );
    expect(enlace.getAttribute('target')).toBe('_blank');
    expect(enlace.getAttribute('rel')).toContain('noopener');
    expect(enlace.getAttribute('aria-label')).toBe(
      'Escríbele a Alberto por WhatsApp',
    );
    expect(enlace.querySelector('i.fab.fa-whatsapp')).toBeTruthy();
  });

  it('should switch the accessible label to English with the language', () => {
    language.lang.set(LANGUAGES.ENGLISH);
    fixture.detectChanges();
    const enlace: HTMLAnchorElement =
      fixture.nativeElement.querySelector('a.boton-whatsapp');
    expect(enlace.getAttribute('aria-label')).toBe(
      'Message Alberto on WhatsApp',
    );
  });
});
