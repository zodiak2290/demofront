import { Injectable } from '@angular/core';
import { getApp, getApps, initializeApp } from 'firebase/app';
import { collection, getDocs, getFirestore, Timestamp } from 'firebase/firestore';
import { defer, from, map, Observable, shareReplay } from 'rxjs';
import { environment } from 'src/environments/environment';

export type ExperienceDate = Timestamp | Date | string | null | undefined;

export interface Experience {
  id?: number | string;
  nombre?: string;
  puesto?: string;
  cargo?: string;
  fechaInicial?: ExperienceDate;
  fechaFin?: ExperienceDate;
  descripcionEmpleo?: string;
  logros?: string[];
  responsabilidades?: string[];
  tecnologias?: string[];
  logoUrl?: string;
}

export function experienceDateToDate(value: ExperienceDate): Date | null {
  if (!value) return null;
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
  if (typeof value === 'string') {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  }
  if (typeof value === 'object' && 'toDate' in value && typeof value.toDate === 'function') {
    const parsed = value.toDate();
    return parsed instanceof Date && !Number.isNaN(parsed.getTime()) ? parsed : null;
  }
  return null;
}

export function sortExperiencesNewestFirst(experiences: Experience[]): Experience[] {
  return [...experiences].sort((first, second) => {
    const firstEnd = experienceDateToDate(first.fechaFin);
    const secondEnd = experienceDateToDate(second.fechaFin);
    const firstIsCurrent = !firstEnd || firstEnd.getTime() > Date.now();
    const secondIsCurrent = !secondEnd || secondEnd.getTime() > Date.now();

    if (firstIsCurrent !== secondIsCurrent) return firstIsCurrent ? -1 : 1;
    if (firstEnd && secondEnd && firstEnd.getTime() !== secondEnd.getTime()) {
      return secondEnd.getTime() - firstEnd.getTime();
    }
    if (firstEnd && !secondEnd) return -1;
    if (!firstEnd && secondEnd) return 1;

    const firstStart = experienceDateToDate(first.fechaInicial)?.getTime() ?? 0;
    const secondStart = experienceDateToDate(second.fechaInicial)?.getTime() ?? 0;
    return secondStart - firstStart;
  });
}

@Injectable({ providedIn: 'root' })
export class ExperienceService {
  private readonly firestore = getFirestore(
    getApps().some((app) => app.name === '[DEFAULT]')
      ? getApp()
      : initializeApp(environment.firebase),
  );

  private readonly experiences$: Observable<Experience[]> = defer(() =>
    from(getDocs(collection(this.firestore, 'Empresas'))),
  ).pipe(
    map(
      (snapshot) =>
        snapshot.docs.map((document) => ({ ...document.data(), id: document.id })) as Experience[],
    ),
    shareReplay({ bufferSize: 1, refCount: false }),
  );

  getExperiences(): Observable<Experience[]> {
    return this.experiences$;
  }
}
