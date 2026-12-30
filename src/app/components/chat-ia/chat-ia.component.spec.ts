import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';
import { ChatIaComponent } from './chat-ia.component';
import { ChatIaService } from './clases/chat-ia.service';

describe('ChatIaComponent', () => {
  let component: ChatIaComponent;
  let fixture: ComponentFixture<ChatIaComponent>;
  let chat: jasmine.SpyObj<ChatIaService>;

  beforeEach(async () => {
    chat = jasmine.createSpyObj<ChatIaService>('ChatIaService', ['preguntar', 'escalar']);
    chat.preguntar.and.returnValue(
      of({
        respuesta: 'Sí, en banca.',
        fuentes: [{ documento: 'CV', seccion: 'Santander' }],
      }),
    );
    await TestBed.configureTestingModule({
      imports: [ChatIaComponent, TranslateModule.forRoot()],
      providers: [{ provide: ChatIaService, useValue: chat }],
    }).compileComponents();
    fixture = TestBed.createComponent(ChatIaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and show suggested questions', () => {
    expect(component).toBeTruthy();
    const botones = fixture.nativeElement.querySelectorAll(
      'app-preguntas-sugeridas button',
    );
    expect(botones.length).toBe(4);
  });

  it('should append question and answer', () => {
    component.enviar('¿Tiene experiencia en banca?');
    expect(chat.preguntar).toHaveBeenCalledWith({
      pregunta: '¿Tiene experiencia en banca?',
      idioma: 'es',
    });
    expect(component.mensajes.map((m) => m.rol)).toEqual([
      'usuario',
      'asistente',
    ]);
    expect(component.cargando).toBeFalse();
    expect(component.mensajes[1].fuentes?.length).toBe(1);
  });

  it('should offer escalation without sending anything', () => {
    chat.preguntar.and.returnValue(
      of({
        respuesta: 'Claro.',
        fuentes: [],
        escalado: false,
        ofertaEscalacion: { motivo: 'intencion_contacto' },
      }),
    );
    component.enviar('Quiero agendar una entrevista con Alberto');
    expect(component.oferta).toBeTruthy();
    expect(chat.escalar).not.toHaveBeenCalled();
  });

  it('should send the notice only after visitor confirms with name, number and email', () => {
    chat.preguntar.and.returnValue(
      of({
        respuesta: 'Claro.',
        fuentes: [],
        ofertaEscalacion: { motivo: 'intencion_contacto' },
      }),
    );
    chat.escalar.and.returnValue(
      of({ respuesta: 'Aviso enviado a Alberto.', escalado: true }),
    );
    component.enviar('Quiero agendar una entrevista con Alberto');
    component.visitante = {
      nombre: 'Ana Reclutadora',
      telefono: '+52 951 000 0000',
      correo: 'ana@empresa.com',
    };
    component.confirmarAviso();
    expect(chat.escalar).toHaveBeenCalledWith(
      'Quiero agendar una entrevista con Alberto',
      'es',
      component.visitante,
    );
    expect(component.oferta).toBeNull();
    expect(component.mensajes.at(-1)?.escalado).toBeTrue();
  });

  it('should show an error message when the proxy fails', () => {
    chat.preguntar.and.returnValue(throwError(() => new Error('down')));
    component.enviar('¿Qué stack domina?');
    expect(component.mensajes[1].rol).toBe('error');
    expect(component.cargando).toBeFalse();
  });
});
