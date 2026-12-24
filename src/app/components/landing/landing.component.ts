import { CommonModule } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { TranslateModule } from '@ngx-translate/core';
import { LANGUAGES } from 'src/app/enums/languages.enum';
import { THEMES } from 'src/app/enums/themes.enum';
import { EmpresaService } from 'src/app/services/empresa/empresa.service';
import { LanguageService } from 'src/app/services/language/language.service';
import { SocialIconService } from 'src/app/services/social-icon/social-icon.service';
import { ThemeService } from 'src/app/services/theme/theme.service';
import { UserService } from 'src/app/services/user/user.service';
import { FormulariosModule } from 'src/app/modules/formularios/formularios.module';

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

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterModule, FontAwesomeModule, TranslateModule, FormulariosModule],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css',
})
export class LandingComponent implements OnInit {
  private readonly userService = inject(UserService);
  private readonly empresaService = inject(EmpresaService);
  private readonly languageService = inject(LanguageService);
  private readonly themeService = inject(ThemeService);
  private readonly socialIconService = inject(SocialIconService);

  readonly year = new Date().getFullYear();
  readonly LANGUAGES = LANGUAGES;
  readonly THEMES = THEMES;
  readonly language = this.languageService.lang;
  readonly theme = this.themeService.theme;
  readonly loadingSkills = signal(true);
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
