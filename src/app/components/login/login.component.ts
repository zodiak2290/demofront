import { Component, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UserModel } from '../../modelos/user';
import { UserService } from '../../services/user/user.service';
import { ToastrService } from 'ngx-toastr';
import { FormsModule } from '@angular/forms';

import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [FormsModule, RouterLink, TranslatePipe],
})
export class LoginComponent {
  private _router = inject(Router);

  private mensaje: string;
  public user: UserModel;
  ingresando: boolean = false;

  private toastr = inject(ToastrService);
  private _userService = inject(UserService);

  constructor() {
    this.user = new UserModel('', '', '', '', '', '', '');
  }

  async onSubmit() {
    this.ingresando = true;
    try {
      const result = await this._userService.login(this.user.email, this.user.pass);
      this.ingresando = false;
      if (result.user && result.user.uid) {
        this._router.navigate(['/home']);
      }
    } catch (error) {
      this.mensaje = 'Error al iniciar sesión, verifique sus credenciales';
      this.ingresando = false;
      this.toastr.error(this.mensaje, 'Importante');
    }
  }
}
