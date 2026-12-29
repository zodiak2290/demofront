import {
  Component,
  OnInit,
  DoCheck,
  ViewChild,
  Renderer2,
  ElementRef,
  inject,
} from '@angular/core';
import { UserService } from './services/user/user.service';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { environment } from 'src/environments/environment';
import { LanguageService } from './services/language/language.service';
import { ThemeService } from './services/theme/theme.service';
import { animate, state, style, transition, trigger } from '@angular/animations';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { TopBarComponent } from './components/top-bar/top-bar.component';
declare global {
  interface Window {
    dataLayer: any[];
    gtag?: (...args: any[]) => void;
  }
}
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  animations: [
    trigger('toggleSidebar', [
      state(
        'open',
        style({
          width: '250px',
          opacity: 1,
        }),
      ),
      state(
        'closed',
        style({
          width: '0px',
          opacity: 0,
        }),
      ),
      transition('open <=> closed', [animate('300ms ease-in-out')]),
    ]),
  ],
  imports: [SidebarComponent, TopBarComponent, RouterOutlet],
})
export class AppComponent implements OnInit {
  private _userService = inject(UserService);
  private _router = inject(Router);
  private languageService = inject(LanguageService);
  private themeService = inject(ThemeService);
  private renderer = inject(Renderer2);
  private el = inject(ElementRef);

  public title: string;
  public year = 0;
  public isLandingPage = false;
  // La primera navegación ya la registra el gtag('config', ...) de
  // index.html; solo se mandan page_view manuales en las siguientes
  // rutas de la SPA para no duplicar la visita inicial.
  private primeraNavegacion = true;

  constructor() {
    this.isLandingPage = this.isRootUrl(this._router.url);
    this._router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.isLandingPage = this.isRootUrl(event.urlAfterRedirects);
        this.closeSidebarOnMobile();
        this.registrarPageView(event.urlAfterRedirects);
      }
    });
    this.title = 'Demo';
  }

  private isRootUrl(url: string): boolean {
    const path = url.split(/[?#]/)[0];
    return path === '/' || path === '' || path === '/demos' || path.startsWith('/demos/');
  }

  initLanguage() {
    this.languageService.init();
  }

  initTheme() {
    this.themeService.init();
  }

  initToggleSidebar() {
    const sidebarToggles = this.el.nativeElement.querySelectorAll(
      '#sidebarToggle, #sidebarToggleTop',
    );
    const sidebar = this.el.nativeElement.querySelector('.sidebar');

    sidebarToggles.forEach((btn: HTMLElement) => {
      this.renderer.listen(btn, 'click', () => {
        if (document.body.classList.contains('sidebar-toggled')) {
          this.renderer.removeClass(document.body, 'sidebar-toggled');
        } else {
          this.renderer.addClass(document.body, 'sidebar-toggled');
        }

        // toggle 'toggled' en sidebar
        if (sidebar.classList.contains('toggled')) {
          this.renderer.removeClass(sidebar, 'toggled');
        } else {
          this.renderer.addClass(sidebar, 'toggled');
        }
      });
    });
  }

  // En móvil el sidebar abierto es un drawer sobre el contenido
  // (app.component.css); al navegar se cierra para no tapar la página.
  // En escritorio .toggled es el modo mini y se respeta.
  private closeSidebarOnMobile() {
    if (typeof window === 'undefined' || window.innerWidth >= 768) {
      return;
    }
    const sidebar = this.el.nativeElement.querySelector('.sidebar');
    this.renderer.removeClass(document.body, 'sidebar-toggled');
    if (sidebar) {
      this.renderer.removeClass(sidebar, 'toggled');
    }
  }

  // GA4 se carga en src/index.html solo en el dominio de producción
  // (albertomartinez.dev); en local/preview window.gtag no existe y este
  // método no manda nada. Ahí window.gtag empuja el objeto `arguments`
  // a dataLayer. El loader
  // anterior definía un gtag local con rest params (dataLayer.push(args),
  // un Array) que gtag.js ignora en silencio, y nunca asignaba
  // window.gtag, así que ningún hit llegaba a GA.
  private registrarPageView(url: string) {
    if (!environment.production || typeof window.gtag !== 'function') {
      return;
    }
    if (this.primeraNavegacion) {
      this.primeraNavegacion = false;
      return;
    }
    window.gtag('event', 'page_view', {
      page_path: url,
      page_location: window.location.href,
      page_title: document.title,
    });
  }

  async loadInfoUser() {
    this._userService.getFirstInfoUser();
  }

  ngOnInit() {
    this.initLanguage();
    this.initTheme();
    this.initToggleSidebar();
    this.loadInfoUser();
    this.year = new Date().getFullYear();
  }
}
