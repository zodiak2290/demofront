import { Component, OnInit, inject } from '@angular/core';
import { Router, ActivatedRoute, Params, RouterLink } from '@angular/router';
import { UserModel } from '../../modelos/user';
import { UserService } from '../../services/user/user.service';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
  providers: [UserService],
  imports: [FormsModule, RouterLink],
})
export class RegisterComponent {
  private _userService = inject(UserService);

  public user: UserModel;

  constructor() {
    this.user = new UserModel('', '', '', '', '', '', '');
  }

  async onSubmit(registerForm) {
    try {
      const result = await this._userService.register(this.user.email, this.user.pass);
      registerForm.reset();
    } catch (error) {
      console.error(error);
    }
  }
}
