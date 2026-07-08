import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';

import { SignupModel } from '../models/signup.model';
import { LoginModel } from '../models/login.model';
import { ForgotPasswordModel } from '../models/forgot-password.model';
import { ResetPasswordModel } from '../models/reset-password.model';

import { ApiResponse } from '../models/api-response.model';
import { LoginResponseModel } from '../models/login-response.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);

  private apiUrl = environment.apiUrl;

  // ==========================
  // Register
  // ==========================
  signup(data: SignupModel): Observable<ApiResponse<object>> {

    return this.http.post<ApiResponse<object>>(
      `${this.apiUrl}/Register/Register`,
      data
    );

  }

  // ==========================
  // Login
  // ==========================
  login(data: LoginModel): Observable<ApiResponse<LoginResponseModel>> {

    return this.http.post<ApiResponse<LoginResponseModel>>(
      `${this.apiUrl}/Login/Login`,
      data
    );

  }

  // ==========================
  // Forgot Password
  // ==========================
  forgotPassword(data: ForgotPasswordModel): Observable<ApiResponse<object>> {

    return this.http.post<ApiResponse<object>>(
      `${this.apiUrl}/Login/ForgotPassword`,
      data
    );

  }

  // ==========================
  // Reset Password
  // ==========================
  resetPassword(
    data: ResetPasswordModel,
    token: string
  ): Observable<ApiResponse<object>> {

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    return this.http.post<ApiResponse<object>>(
      `${this.apiUrl}/Login/ResetPassword`,
      data,
      { headers }
    );

  }

}