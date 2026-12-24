import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component, Pipe, PipeTransform } from '@angular/core';
import { By } from '@angular/platform-browser';
import { of } from 'rxjs';
import { Experience, ExperienceService } from '../../services/experience/experience.service';
import { TimelineComponent } from './timeline.component';

@Pipe({ name: 'localizeDate' })
class MockLocalizeDatePipe implements PipeTransform {
  transform(): string {
    return 'formatted-date';
  }
}

describe('TimelineComponent', () => {
  let fixture: ComponentFixture<TimelineComponent>;
  const experiences: Experience[] = [
    {
      nombre: 'Current Company',
      fechaInicial: new Date('2023-01-01'),
      fechaFin: null,
      descripcionEmpleo: 'Current role details',
      tecnologias: ['Angular', 'Firebase'],
    },
    {
      nombre: 'Previous Company',
      fechaInicial: new Date('2021-01-01'),
      fechaFin: new Date('2022-12-31'),
      descripcionEmpleo: 'Previous role details',
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TimelineComponent, MockLocalizeDatePipe],
      providers: [
        {
          provide: ExperienceService,
          useValue: { getExperiences: () => of(experiences) },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(TimelineComponent);
    fixture.detectChanges();
  });

  afterEach(() => fixture.destroy());

  it('creates and renders every experience from the shared stream', () => {
    expect(fixture.componentInstance).toBeTruthy();
    expect(fixture.debugElement.queryAll(By.css('.timeline')).length).toBe(2);
  });

  it('keeps the complete timeline ordered by end date with current roles first', () => {
    expect(fixture.componentInstance.empresas.map((experience) => experience.nombre)).toEqual([
      'Current Company',
      'Previous Company',
    ]);
  });

  it('shows company, description, technologies and current status', () => {
    const text = fixture.nativeElement.textContent;
    expect(text).toContain('Current Company');
    expect(text).toContain('Current role details');
    expect(text).toContain('Angular, Firebase');
    expect(text).toContain('Actualidad');
  });

  it('renders an empty list without throwing', () => {
    const component = fixture.componentInstance;
    component.empresas = [];
    fixture.detectChanges();
    expect(fixture.debugElement.queryAll(By.css('.timeline')).length).toBe(0);
  });
});
