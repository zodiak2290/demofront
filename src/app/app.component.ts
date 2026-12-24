import { Component, OnInit, DoCheck, ViewChild, Renderer2, ElementRef } from '@angular/core';
import { UserService } from './services/user/user.service';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { LanguageService } from './services/language/language.service';
import { ThemeService } from './services/theme/theme.service';
import { animate, state, style, transition, trigger } from '@angular/animations';
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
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
})
export class AppComponent implements OnInit {
  public title: string;
  public year = 0;
  public isLandingPage = false;

  constructor(
    private _userService: UserService,
    private _router: Router,
    private languageService: LanguageService,
    private themeService: ThemeService,
    private renderer: Renderer2,
    private el: ElementRef,
  ) {
    this.isLandingPage = this.isRootUrl(this._router.url);
    this._router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.isLandingPage = this.isRootUrl(event.urlAfterRedirects);
        if (environment.production) {
          window.gtag('config', environment.firebase.measurementId, {
            page_path: event.urlAfterRedirects,
          });
        }
      }
    });
    this.title = 'Demo';
  }

  private isRootUrl(url: string): boolean {
    return url.split(/[?#]/)[0] === '/' || url.split(/[?#]/)[0] === '';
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

  loadGoogleAnalytics(measurementId: string) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.appendChild(script);

    script.onload = () => {
      (window as any).dataLayer = (window as any).dataLayer || [];
      function gtag(...args: any[]) {
        (window as any).dataLayer.push(args);
      }
      gtag('js', new Date());
      gtag('config', measurementId);
    };
  }

  async loadInfoUser() {
    this._userService.getFirstInfoUser();
  }

  ngOnInit() {
    this.initLanguage();
    this.initTheme();
    this.initToggleSidebar();
    this.loadGoogleAnalytics(environment.firebase.measurementId);
    this.loadInfoUser();
    this.year = new Date().getFullYear();
  }
}
