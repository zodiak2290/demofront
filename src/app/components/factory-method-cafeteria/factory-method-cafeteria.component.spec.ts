import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { FactoryMethodCafeteriaComponent } from './factory-method-cafeteria.component';
import { CafeteriaLatte } from './clases/cafeteria-latte';
import { CafeteriaFrappe } from './clases/cafeteria-frappe';
import { INGREDIENTES } from '../decorator-cafeteria/constantes/ingredientes.constantes';

describe('Factory Method — Cafetería', () => {
  it('cada fábrica crea su bebida base con crearBebida()', () => {
    expect(new CafeteriaLatte().crearBebida().descripcion()).toBe('Latte');
    expect(new CafeteriaLatte().crearBebida().costo()).toBe(55);
    expect(new CafeteriaFrappe().crearBebida().descripcion()).toBe('Frappé');
    expect(new CafeteriaFrappe().crearBebida().costo()).toBe(50);
  });

  it('preparar() aplica los decoradores reutilizados sobre la base creada', () => {
    const extras = INGREDIENTES.filter((i) => i.id === 'leche' || i.id === 'chocolate');
    const bebida = new CafeteriaLatte().preparar(extras);
    expect(bebida.descripcion()).toBe('Latte + Leche + Chocolate');
    expect(bebida.costo()).toBe(67.5);
  });

  it('el componente cambia de método, suma ingredientes y reinicia', async () => {
    await TestBed.configureTestingModule({
      imports: [FactoryMethodCafeteriaComponent],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(FactoryMethodCafeteriaComponent);
    const component = fixture.componentInstance;
    expect(component.total).toBe(35);
    component.elegirMetodo(component.metodos[2]);
    component.alternar(component.ingredientes[0]);
    expect(component.descripcion).toBe('Latte + Leche');
    expect(component.total).toBe(60);
    expect(component.cadenaCodigo).toBe('new Leche(new CafeteriaLatte().crearBebida())');
    expect(component.capas[0].nombre).toBe('CafeteriaLatte');
    component.reiniciar();
    expect(component.total).toBe(35);
    expect(component.seleccionados.length).toBe(0);
  });
});
