import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  ActivatedRoute,
  Router,
  RouterLink
} from '@angular/router';

import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { AuthService } from '../../../services/auth.service';
import { NotificationService } from '../../../services/notification.service';

import { ResetPasswordModel } from '../../../models/reset-password.model';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-reset-password',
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
  templateUrl: './reset-password.html',
  styleUrl: './reset-password.scss'
})

export class ResetPassword implements OnInit {

  loading = false;

 

  hidePassword = true;

  hideConfirmPassword = true;

  token = '';

  // Reactive Form


  resetPasswordForm = new FormGroup({

    newPassword: new FormControl('', [
      Validators.required,
      Validators.minLength(8)
    ]),

    confirmPassword: new FormControl('', [
      Validators.required
    ])

  });

  // Constructor


  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService,
    private notification: NotificationService
  ) {}


  // Lifecycle Hook


  ngOnInit(): void {

    this.token =
      this.route.snapshot.queryParamMap.get('token') || '';

    console.log('Reset Token : ', this.token);

  }

  togglePassword(): void {

  this.hidePassword = !this.hidePassword;

}

toggleConfirmPassword(): void {

  this.hideConfirmPassword = !this.hideConfirmPassword;

}

resetPassword(): void {

  this.resetPasswordForm.markAllAsTouched();

  if (this.resetPasswordForm.invalid) {

    return;

  }

  this.loading = true;

  if (!this.token) {

    this.notification.error("Invalid or Missing Reset Token");

    return;

  }

  const request: ResetPasswordModel = {

    newPassword: this.resetPasswordForm.value.newPassword!,
    confirmPassword: this.resetPasswordForm.value.confirmPassword!

  };

  this.authService
      .resetPassword(request, this.token)
      .subscribe({

        next: (response) => {

          this.loading = false;

          console.log(response);

          this.notification.success(response.message);

          this.router.navigate(['/login']);

        },

        error: (error) => {
          this.loading = false;

          console.log(error);

          this.notification.error(error.error.message);

        }

      });

}



}