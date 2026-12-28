import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { Pedido } from './clases/pedido';
import { ACCIONES, PASOS_PEDIDO } from './constantes/acciones.constantes';
import {
  BotonAccionPedidoComponent,
  PanelTransicionesComponent,
  StatePedidosComponent,
} from './state-pedidos.component';

describe('Pedido (patrón State)', () => {
  it('empieza en Recibido y permite preparar o cancelar', () => {
    const pedido = new Pedido();
    expect(pedido.estado.nombre).toBe('Recibido');
    expect(pedido.estado.nombreClase).toBe('RecibidoEstado');
    expect(pedido.estado.acciones().map((a) => a.id)).toEqual([
      'preparar',
      'cancelar',
    ]);
    expect(pedido.registro).toEqual(['new Pedido() // estado: RecibidoEstado']);
  });

  it('recorre Recibido → Preparando → Listo → Entregado', () => {
    const pedido = new Pedido();
    expect(pedido.ejecutar('preparar')).toBe(true);
    expect(pedido.estado.nombre).toBe('Preparando');
    expect(pedido.estado.acciones().map((a) => a.id)).toEqual(['listo']);
    expect(pedido.ejecutar('listo')).toBe(true);
    expect(pedido.estado.nombre).toBe('Listo');
    expect(pedido.estado.acciones().map((a) => a.id)).toEqual(['entregar']);
    expect(pedido.ejecutar('entregar')).toBe(true);
    expect(pedido.estado.nombre).toBe('Entregado');
    expect(pedido.estado.acciones()).toEqual([]);
    expect(pedido.registro).toContain(
      "pedido.ejecutar('preparar'): RecibidoEstado → PreparandoEstado",
    );
    expect(pedido.registro).toContain(
      "pedido.ejecutar('entregar'): ListoEstado → EntregadoEstado",
    );
  });

  it('cancela solo desde Recibido', () => {
    const pedido = new Pedido();
    expect(pedido.ejecutar('cancelar')).toBe(true);
    expect(pedido.estado.nombre).toBe('Cancelado');
    expect(pedido.estado.acciones()).toEqual([]);
  });

  it('rechaza acciones no permitidas sin cambiar el estado', () => {
    const pedido = new Pedido();
    expect(pedido.ejecutar('entregar')).toBe(false);
    expect(pedido.estado.nombre).toBe('Recibido');
    pedido.ejecutar('preparar');
    expect(pedido.ejecutar('cancelar')).toBe(false);
    expect(pedido.estado.nombre).toBe('Preparando');
    pedido.ejecutar('listo');
    expect(pedido.ejecutar('cancelar')).toBe(false);
    expect(pedido.estado.nombre).toBe('Listo');
    pedido.ejecutar('entregar');
    expect(pedido.ejecutar('preparar')).toBe(false);
    expect(pedido.estado.nombre).toBe('Entregado');
    expect(pedido.registro).toContain(
      "pedido.ejecutar('cancelar') ✗ PreparandoEstado no lo permite",
    );
  });

  it('reiniciar vuelve a Recibido con registro limpio', () => {
    const pedido = new Pedido();
    pedido.ejecutar('preparar');
    pedido.reiniciar();
    expect(pedido.estado.nombre).toBe('Recibido');
    expect(pedido.registro.length).toBe(1);
  });
});

describe('StatePedidosComponent', () => {
  let component: StatePedidosComponent;
  let fixture: ComponentFixture<StatePedidosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatePedidosComponent, RouterTestingModule],
    }).compileComponents();
    fixture = TestBed.createComponent(StatePedidosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('muestra Recibido y habilita solo preparar y cancelar', () => {
    expect(component.estado.nombre).toBe('Recibido');
    expect(component.cancelado).toBe(false);
    expect(component.accionesPermitidas).toBe('Preparar, Cancelar');
    expect(component.permitida(ACCIONES.preparar)).toBe(true);
    expect(component.permitida(ACCIONES.cancelar)).toBe(true);
    expect(component.permitida(ACCIONES.listo)).toBe(false);
    expect(component.permitida(ACCIONES.entregar)).toBe(false);
    const botones = fixture.nativeElement.querySelectorAll(
      'app-boton-accion-pedido button',
    );
    expect(botones.length).toBe(4);
    expect(botones[0].disabled).toBe(false);
    expect(botones[1].disabled).toBe(true);
    expect(botones[3].disabled).toBe(false);
  });

  it('avanza el pedido y marca actual y completados', () => {
    component.ejecutar(ACCIONES.preparar);
    expect(component.estado.nombre).toBe('Preparando');
    expect(component.esActual(PASOS_PEDIDO[1])).toBe(true);
    expect(component.esActual(PASOS_PEDIDO[0])).toBe(false);
    expect(component.esCompletado(PASOS_PEDIDO[0])).toBe(true);
    expect(component.esCompletado(PASOS_PEDIDO[1])).toBe(false);
    expect(component.accionesPermitidas).toBe('Marcar listo');
    component.ejecutar(ACCIONES.listo);
    component.ejecutar(ACCIONES.entregar);
    expect(component.estado.nombre).toBe('Entregado');
    expect(component.accionesPermitidas).toBe('ninguna (estado final)');
    expect(component.registro.length).toBe(4);
  });

  it('al cancelar no marca ningún paso como actual ni completado', () => {
    component.ejecutar(ACCIONES.cancelar);
    expect(component.estado.nombre).toBe('Cancelado');
    expect(component.cancelado).toBe(true);
    expect(component.esActual(PASOS_PEDIDO[0])).toBe(false);
    expect(component.esCompletado(PASOS_PEDIDO[0])).toBe(false);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain(
      'Este pedido quedó cancelado.',
    );
  });

  it('reiniciar regresa a Recibido', () => {
    component.ejecutar(ACCIONES.preparar);
    component.reiniciar();
    expect(component.estado.nombre).toBe('Recibido');
    expect(component.registro.length).toBe(1);
  });
});

describe('componentes reutilizables de la demo', () => {
  it('el botón emite ejecutar y trae valores por defecto', () => {
    const boton = new BotonAccionPedidoComponent();
    expect(boton.etiqueta).toBe('');
    expect(boton.detalle).toBe('');
    expect(boton.habilitado).toBe(false);
    let emisiones = 0;
    boton.ejecutar.subscribe(() => emisiones++);
    boton.ejecutar.emit();
    expect(emisiones).toBe(1);
  });

  it('el panel trae valores por defecto', () => {
    const panel = new PanelTransicionesComponent();
    expect(panel.estadoClase).toBe('');
    expect(panel.accionesPermitidas).toBe('');
    expect(panel.registro).toEqual([]);
  });
});
