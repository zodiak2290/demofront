import { Routes, RouterModule, PreloadAllModules } from '@angular/router';
import { NgModule } from '@angular/core';
import { HomeComponent } from '../components/home/home.component';
import { LoginComponent } from '../components/login/login.component';
import { RegisterComponent } from '../components/register/register.component';
import { TimelineComponent } from '../components/timeline/timeline.component';
import { ProfileComponent } from '../components/profile/profile.component';
import { ContactoComponent } from '../components/contacto/contacto.component';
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
  { path: 'contacto', component: ContactoComponent },
  { path: 'settings', component: SettingsComponent },
  {
    path: 'dinamycFormView',
    loadComponent: () =>
      import('../components/views/dinamyc-form-view/dinamyc-form-view.component').then(
        (m) => m.DinamycFormViewComponent,
      ),
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
