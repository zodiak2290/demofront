import { CommonModule } from '@angular/common';
import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterModule } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { TranslateModule } from '@ngx-translate/core';
import { LANGUAGES } from 'src/app/enums/languages.enum';
import { THEMES } from 'src/app/enums/themes.enum';
import { EmpresaService } from 'src/app/services/empresa/empresa.service';
import {
  Experience,
  ExperienceDate,
  ExperienceService,
  experienceDateToDate,
  sortExperiencesNewestFirst,
} from 'src/app/services/experience/experience.service';
import { LanguageService } from 'src/app/services/language/language.service';
import { SocialIconService } from 'src/app/services/social-icon/social-icon.service';
import { ThemeService } from 'src/app/services/theme/theme.service';
import { UserService } from 'src/app/services/user/user.service';

import { BotonChatFlotanteComponent } from 'src/app/components/chat-ia/boton-chat-flotante.component';
import { BotonWhatsappComponent } from 'src/app/components/boton-whatsapp/boton-whatsapp.component';
import { ContactoComponent } from '../contacto/contacto.component';
import { SeccionDemosComponent } from '../demos-clientes/seccion-demos/seccion-demos.component';

interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  name: string;
  skills: Skill[];
}

interface SocialLink {
  url: string;
  label: string;
  icon: IconDefinition | null;
}

interface CompanyLogo {
  src: string;
  alt: string;
}

@Component({
  selector: 'app-landing',
  imports: [
    CommonModule,
    RouterModule,
    FontAwesomeModule,
    TranslateModule,
    ContactoComponent,
    BotonChatFlotanteComponent,
    BotonWhatsappComponent,
    SeccionDemosComponent,
  ],
  standalone: true,
  templateUrl: './landing.component.html',
  styleUrls: ['../../shared/landing-theme.css', './landing.component.css'],
})
export class LandingComponent implements OnInit {
  private readonly userService = inject(UserService);
  private readonly empresaService = inject(EmpresaService);
  private readonly experienceService = inject(ExperienceService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly languageService = inject(LanguageService);
  private readonly themeService = inject(ThemeService);
  private readonly socialIconService = inject(SocialIconService);

  readonly year = new Date().getFullYear();
  readonly LANGUAGES = LANGUAGES;
  readonly THEMES = THEMES;
  readonly language = this.languageService.lang;
  readonly theme = this.themeService.theme;
  readonly loadingSkills = signal(true);
  readonly loadingExperiences = signal(true);
  readonly experiences = signal<Experience[]>([]);
  readonly failedExperienceLogos = signal<Set<string>>(new Set());
  readonly latestExperiences = computed(() =>
    sortExperiencesNewestFirst(this.experiences()).slice(0, 4),
  );
  readonly skillCategories = signal<SkillCategory[]>([]);
  readonly orbitalSkills = computed(() =>
    this.skillCategories()
      .flatMap((category) => category.skills)
      .filter(
        (skill, index, skills) =>
          skills.findIndex(
            (candidate) => candidate.name.toLowerCase() === skill.name.toLowerCase(),
          ) === index,
      )
      .sort((a, b) => b.level - a.level)
      .slice(0, 7),
  );
  readonly profile = this.userService.infoUser;

  readonly displayName = computed(() => this.profile()?.nombre?.trim() || 'Portfolio');
  readonly displayRole = computed(() => this.profile()?.rol?.trim() || '');
  readonly socialLinks = computed<SocialLink[]>(() => {
    const links = this.profile()?.socialLinks;
    if (!Array.isArray(links)) return [];

    return links
      .map((item: { url?: string } | string) => (typeof item === 'string' ? item : item?.url || ''))
      .filter((url: string) => /^https?:\/\//i.test(url))
      .map((url: string) => ({
        url,
        label: this.socialLabel(url),
        icon: this.socialIconService.getIcon(url),
      }));
  });

  ngOnInit(): void {
    void this.loadSkills();
    this.loadExperiences();
  }

  toggleLanguage(): void {
    const nextLanguage =
      this.language() === LANGUAGES.ENGLISH ? LANGUAGES.SPANISH : LANGUAGES.ENGLISH;
    this.languageService.setLang(nextLanguage);
  }

  toggleTheme(): void {
    const nextTheme = this.theme() === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK;
    this.themeService.setTheme(nextTheme);
  }

  scrollTo(sectionId: string): void {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  orbitSpeed(index: number): string {
    return `${16 + ((index * 7) % 19)}s`;
  }

  orbitDirection(index: number): string {
    return index % 2 === 0 ? 'normal' : 'reverse';
  }

  experienceDate(value: ExperienceDate): string {
    const date = experienceDateToDate(value);
    if (!date) return '';

    const locale = this.language() === LANGUAGES.ENGLISH ? 'en' : 'es';
    return new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric' }).format(date);
  }

  experienceIsCurrent(experience: Experience): boolean {
    const endDate = experienceDateToDate(experience.fechaFin);
    return !endDate || endDate.getTime() > Date.now();
  }

  experienceLogos(experience: Experience): CompanyLogo[] {
    if (experience.logoUrl?.trim()) {
      return [{ src: experience.logoUrl.trim(), alt: experience.nombre || 'Empresa' }];
    }

    const company = this.normalizeCompanyName(experience.nombre);
    const description = this.normalizeCompanyName(experience.descripcionEmpleo);
    const logos: CompanyLogo[] = [];

    if (company.includes('neoris') || company.includes('santander')) {
      logos.push({ src: 'assets/logos/santander.svg', alt: 'Santander' });
    }
    if (company.includes('cemex') || description.includes('cemex')) {
      logos.push({ src: 'assets/logos/cemex.png', alt: 'CEMEX' });
    }

    const knownLogoPaths: Record<string, CompanyLogo> = {
      advancio: { src: 'assets/logos/advancio.svg', alt: 'Advancio' },
      'gobierno del estado de nuevo leon': {
        src: 'assets/logos/gobierno-nuevo-leon.svg',
        alt: 'Gobierno del Estado de Nuevo León',
      },
    };
    if (!logos.length && knownLogoPaths[company]) logos.push(knownLogoPaths[company]);

    return logos;
  }

  companyInitials(companyName: string | undefined): string {
    return (companyName || '?')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('');
  }

  companyLogoFailed(experience: Experience, logo: CompanyLogo): void {
    const key = this.logoFailureKey(experience, logo);
    this.failedExperienceLogos.update((failed) => new Set(failed).add(key));
  }

  shouldShowCompanyLogo(experience: Experience, logo: CompanyLogo): boolean {
    return !this.failedExperienceLogos().has(this.logoFailureKey(experience, logo));
  }

  shouldShowCompanyMonogram(experience: Experience): boolean {
    return !this.experienceLogos(experience).some((logo) =>
      this.shouldShowCompanyLogo(experience, logo),
    );
  }

  shouldShowCompanyName(experience: Experience): boolean {
    return this.shouldShowCompanyMonogram(experience);
  }

  experienceHighlights(experience: Experience): string[] {
    const structuredItems = experience.logros || experience.responsabilidades;
    if (Array.isArray(structuredItems)) {
      return structuredItems
        .map((item) => item.trim())
        .filter(Boolean)
        .slice(0, 3);
    }

    const description = experience.descripcionEmpleo?.trim();
    if (!description) return [];
    return description
      .split(/\n+|(?<=[.!?])\s+/)
      .map((item) => item.trim())
      .filter(Boolean)
      .slice(0, 3);
  }

  private async loadSkills(): Promise<void> {
    this.loadingSkills.set(true);
    try {
      const snapshot = await this.empresaService.getHabilidades();
      const categories: SkillCategory[] = [];

      snapshot.forEach((doc) => {
        const documentData = doc.data() as Record<string, unknown>;
        for (const [categoryName, values] of Object.entries(documentData || {})) {
          if (!values || typeof values !== 'object' || Array.isArray(values)) continue;

          const skills = Object.entries(values as Record<string, unknown>)
            .map(([name, value]) => ({ name, level: this.toPercentage(value) }))
            .filter((skill): skill is Skill => skill.level !== null)
            .sort((a, b) => b.level - a.level);

          if (skills.length) categories.push({ name: categoryName, skills });
        }
      });

      this.skillCategories.set(categories);
    } catch (error) {
      console.error('No se pudieron cargar las habilidades:', error);
      this.skillCategories.set([]);
    } finally {
      this.loadingSkills.set(false);
    }
  }

  private loadExperiences(): void {
    this.loadingExperiences.set(true);
    this.experienceService
      .getExperiences()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (experiences) => {
          this.experiences.set(experiences);
          this.loadingExperiences.set(false);
        },
        error: (error: unknown) => {
          console.error('No se pudo cargar la experiencia profesional:', error);
          this.experiences.set([]);
          this.loadingExperiences.set(false);
        },
      });
  }

  private logoFailureKey(experience: Experience, logo: CompanyLogo): string {
    return `${this.normalizeCompanyName(experience.nombre)}|${logo.src}`;
  }

  private normalizeCompanyName(companyName: string | undefined): string {
    return (companyName || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  private toPercentage(value: unknown): number | null {
    const parsed = typeof value === 'number' ? value : Number(value);
    return Number.isFinite(parsed) && parsed >= 0 ? Math.min(100, Math.round(parsed)) : null;
  }

  private socialLabel(url: string): string {
    const host = new URL(url).hostname.replace(/^www\./, '').toLowerCase();
    if (host.includes('linkedin')) return 'LinkedIn';
    if (host.includes('github')) return 'GitHub';
    if (host.includes('facebook')) return 'Facebook';
    if (host.includes('twitter') || host.includes('x.com')) return 'X / Twitter';
    return host;
  }
}
