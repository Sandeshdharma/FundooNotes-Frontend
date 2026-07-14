import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';

import {
  ReactiveFormsModule,
  FormControl,
  FormGroup,
  Validators
} from '@angular/forms';

import { AuthService } from '../../../services/auth.service';
import { NotificationService } from '../../../services/notification.service';
import { ForgotPasswordModel } from '../../../models/forgot-password.model';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule

  ],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.scss'
})
export class ForgotPassword {

  loading = false;

  forgotPasswordForm = new FormGroup({

    email: new FormControl('', [
      Validators.required,
      Validators.pattern(
        '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$'
      )
    ])

  });

  constructor(
    private authService: AuthService,
    private notification: NotificationService,
    private router: Router
  ) {}

  forgotPassword(): void {

    this.forgotPasswordForm.markAllAsTouched();

    if (this.forgotPasswordForm.invalid) {
      return;
    }

    this.loading = true;

    const forgotPasswordData: ForgotPasswordModel = {

      email: this.forgotPasswordForm.value.email!

    };

    this.authService.forgotPassword(forgotPasswordData).subscribe({

      next: (response) => {

        this.loading  = false;

        this.notification.success(response.message);

        this.router.navigate(['/login']);

      },

      error: (error) => {

        this.loading = false;

        this.notification.error(error.error.message);

      }

    });

  }

}