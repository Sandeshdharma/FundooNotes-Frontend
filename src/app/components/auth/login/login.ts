import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '../../../services/auth.service';
import { NotificationService } from '../../../services/notification.service';

import { LoginModel } from '../../../models/login.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {

  loading =false;

  hidePassword = true;

  constructor(

    private authService: AuthService,

    private notification: NotificationService,

    private router: Router

  ) {}

  loginForm = new FormGroup({

    email: new FormControl('', [

      Validators.required,

      Validators.pattern(
        '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$'
      )

    ]),

    password: new FormControl('', [

      Validators.required,

      Validators.minLength(8)

    ])

  });

  togglePassword() {

    this.hidePassword = !this.hidePassword;

  }

  login() {

    this.loginForm.markAllAsTouched();

    if (this.loginForm.invalid) {

      return;

    }

    this.loading = true;

    const loginData: LoginModel = {

      email: this.loginForm.value.email!,

      password: this.loginForm.value.password!

    };

    this.authService.login(loginData).subscribe({

      next: (response) => {

        this.loading = false;

        console.log("Login Response");

        localStorage.setItem('token',response.data.token);
        localStorage.setItem('userId',response.data.userId.toString());
        localStorage.setItem('firstName', response.data.firstName);
        localStorage.setItem('lastName', response.data.lastName);
        localStorage.setItem('email', response.data.email);
        this.notification.success(response.message);

        this.router.navigate(['/dashboard']);
      },

      error: (error) => {

        this.loading = false;

        console.log("Login Error");

        this.notification.error(error.error.message);

      }

    });

  }

}