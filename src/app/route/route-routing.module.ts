import { Routes, RouterModule, PreloadAllModules } from '@angular/router';
import { NgModule } from '@angular/core';
import { HomeComponent } from '../components/home/home.component';
import { LoginComponent } from '../components/login/login.component';
import { RegisterComponent } from '../components/register/register.component';
import { TimelineComponent } from '../components/timeline/timeline.component';
import { ProfileComponent } from '../components/profile/profile.component';
import { SettingsComponent } from '../components/settings/settings.component';

const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('../components/landing/landing.component').then((m) => m.LandingComponent),
  },
  { path: 'home', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegisterComponent },
  { path: 'profile', component: ProfileComponent },
  { path: 'experience', component: TimelineComponent },
  { path: 'settings', component: SettingsComponent },
  {
    path: 'dinamycFormView',
    loadComponent: () =>
      import('../components/views/dinamyc-form-view/dinamyc-form-view.component').then(
        (m) => m.DinamycFormViewComponent,
      ),
  },
  {
    path: 'componentes/decorator',
    loadComponent: () =>
      import('../components/decorator-cafeteria/decorator-cafeteria.component').then(
        (m) => m.DecoratorCafeteriaComponent,
      ),
  },
  {
    path: 'componentes/strategy',
    loadComponent: () =>
      import('../components/strategy-arena/strategy-arena.component').then(
        (m) => m.StrategyArenaComponent,
      ),
  },
  {
    path: 'componentes/state',
    loadComponent: () =>
      import('../components/state-pedidos/state-pedidos.component').then(
        (m) => m.StatePedidosComponent,
      ),
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
