import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';

@Injectable()
export class RutaGuard {
  router = inject(Router);

  canActivate(): boolean {
    let identity = localStorage.getItem('identity');
    if (identity) {
      return true;
    } else {
      this.router.navigate(['login']);
      return false;
    }
  }
}
