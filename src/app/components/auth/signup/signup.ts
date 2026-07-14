import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink , Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';
// import { passwordMatchValidator } from '../../../validators/password-match.validator';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { NotificationService } from '../../../services/notification.service';
@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ReactiveFormsModule,
    MatCardModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './signup.html',
  styleUrl: './signup.scss'
})
export class Signup {

  loading = false;

  hidePassword = true;

  hideConfirmPassword = true;

  signupForm = new FormGroup(
    {

      firstName: new FormControl('', [
        Validators.required,
        Validators.pattern('^[A-Za-z]{3,}$')
      ]),

      lastName: new FormControl('', [
        Validators.required,
        Validators.pattern('^[A-Za-z]{3,200}$')
      ]),

      email:new FormControl('',[
      Validators.required,

      Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$'
)
]),

      password: new FormControl('', [
        Validators.required,
        Validators.minLength(8)
      ]),

      confirmPassword: new FormControl('', [
        Validators.required
      ])

    },
    // {
    //   validators: passwordMatchValidator
    // }
  );

  constructor(
  private authService: AuthService,
  private router: Router,
  private notification: NotificationService

  
) {

  this.signupForm.get('password')?.valueChanges.subscribe(() => {

    this.signupForm.get('confirmPassword')?.updateValueAndValidity();

  });

}

  togglePassword() {

    this.hidePassword = !this.hidePassword;

  }

  toggleConfirmPassword() {

    this.hideConfirmPassword = !this.hideConfirmPassword;

  }

  signup() {

  this.signupForm.markAllAsTouched();

  if (this.signupForm.invalid) {
    return;
  }

  this.loading = true;

  const signupData = {

    firstName: this.signupForm.value.firstName!,

    lastName: this.signupForm.value.lastName!,

    email: this.signupForm.value.email!,

    password: this.signupForm.value.password!

  };

  this.authService.signup(signupData).subscribe({

    next: (response) => {

      this.loading  = false;

      console.log('Registration Successful');


      this.notification.success(response.message);
      this.router.navigate(['/login']);

    },

    error: (error) => {

      this.loading = false;

      console.log('Registration Failed');

      this.notification.error(error.error);

    }

  });

}
}


