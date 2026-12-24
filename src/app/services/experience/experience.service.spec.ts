import { Experience, experienceDateToDate, sortExperiencesNewestFirst } from './experience.service';

describe('Experience helpers', () => {
  it('normalizes dates from Firestore, Date and string values', () => {
    const firestoreDate = { toDate: () => new Date('2022-01-01T00:00:00.000Z') } as any;

    expect(experienceDateToDate(firestoreDate)?.toISOString()).toBe('2022-01-01T00:00:00.000Z');
    expect(experienceDateToDate(new Date('2023-01-01T00:00:00.000Z'))?.getUTCFullYear()).toBe(2023);
    expect(experienceDateToDate('2024-01-01T00:00:00.000Z')?.getUTCFullYear()).toBe(2024);
    expect(experienceDateToDate('not-a-date')).toBeNull();
    expect(experienceDateToDate(null)).toBeNull();
  });

  it('orders current experience first and then by end date descending', () => {
    const experiences: Experience[] = [
      { nombre: 'Older', fechaInicial: '2018-01-01', fechaFin: '2019-01-01' },
      { nombre: 'Newest', fechaInicial: '2021-01-01', fechaFin: '2022-01-01' },
      { nombre: 'Current', fechaInicial: '2023-01-01', fechaFin: null },
    ];

    expect(sortExperiencesNewestFirst(experiences).map((item) => item.nombre)).toEqual([
      'Current',
      'Newest',
      'Older',
    ]);
    expect(experiences[0].nombre).toBe('Older');
  });

  it('returns an empty list unchanged when Firestore has no experience documents', () => {
    expect(sortExperiencesNewestFirst([])).toEqual([]);
  });
});
