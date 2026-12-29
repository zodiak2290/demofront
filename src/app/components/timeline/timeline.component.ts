import {
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  QueryList,
  ViewChildren,
  inject,
  ChangeDetectionStrategy,
} from '@angular/core';
import { Subscription } from 'rxjs';
import {
  Experience,
  ExperienceDate,
  ExperienceService,
  experienceDateToDate,
  sortExperiencesNewestFirst,
} from '../../services/experience/experience.service';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-timeline',
  templateUrl: './timeline.component.html',
  styleUrls: ['./timeline.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [NgClass],
})
export class TimelineComponent implements OnInit, OnDestroy {
  private experienceService = inject(ExperienceService);

  @ViewChildren('timelineEl') timelineEls!: QueryList<ElementRef>;
  visibleItems: boolean[] = [];
  public empresas: Experience[] = [];
  private readonly subscription = new Subscription();
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    this.subscription.add(
      this.experienceService.getExperiences().subscribe({
        next: (experiences) => {
          this.empresas = sortExperiencesNewestFirst(experiences);
          this.visibleItems = new Array(this.empresas.length).fill(false);
          setTimeout(() => this.setupIntersectionObserver(), 0);
        },
        error: (error: unknown) => {
          console.error('No se pudo cargar la experiencia profesional:', error);
          this.empresas = [];
        },
      }),
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
    this.observer?.disconnect();
  }

  formatDate(value: ExperienceDate): string {
    const date = experienceDateToDate(value);
    if (!date) return '';

    return new Intl.DateTimeFormat('es', { month: 'short', year: 'numeric' }).format(date);
  }

  isCurrent(experience: Experience): boolean {
    const endDate = experienceDateToDate(experience.fechaFin);
    return !endDate || endDate.getTime() > Date.now();
  }

  setupIntersectionObserver() {
    if (typeof IntersectionObserver === 'undefined' || !this.timelineEls) return;

    this.observer?.disconnect();
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = this.timelineEls
            .toArray()
            .findIndex((el) => el.nativeElement === entry.target);
          if (index !== -1) {
            this.visibleItems[index] = entry.isIntersecting;
          }
        });
      },
      { threshold: 0.1 },
    );

    this.timelineEls.forEach((el) => this.observer?.observe(el.nativeElement));
  }
}
