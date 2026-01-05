import {
  HttpClient,
  HttpContext,
  HttpEvent,
  HttpHeaders,
  HttpResponse,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { map, Observable, shareReplay, tap } from 'rxjs';
import { User } from '../models/user';
import { CookieService } from './cookie.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(
    private httpClient: HttpClient,
    private cookieService: CookieService
  ) {}

  public register(formData: FormGroup) {
    return this.httpClient.post('auth/register', formData.value);
  }

  public login(formData: FormGroup): Observable<HttpResponse<any>> {
    return this.httpClient.post<HttpResponse<any>>('auth/login', null, {
      headers: {
        userName: formData.value.userName,
        password: formData.value.password,
      },
      observe: 'response',
    });
  }

  public setAuthHeaderToCookiesStorage(header: HttpHeaders) {
    // Store user info in cookie
    const userName = header.get('userName');
    if (userName) {
      this.cookieService.setCookie('user', JSON.stringify({ userName }), 7);
    }

    // Store auth token in cookie
    const authToken = header.get('authorization');
    if (authToken) {
      this.cookieService.setCookie('authToken', JSON.stringify({ jwt: authToken }), 7);
    }
  }

  public forgotPwd(formData: FormGroup): Observable<HttpResponse<any>> {
    return this.httpClient.post<HttpResponse<any>>(
      'auth/password/forgot',
      formData.value,
      {
        observe: 'response',
      }
    );
  }

  public logout(): Observable<HttpResponse<any>> {
    return this.httpClient.post<HttpResponse<any>>('auth/logout', {});
  }

  public getAuthToken(): string | null {
    const authToken: string | null = this.cookieService.getCookie('authToken');
    return authToken ? JSON.parse(authToken).jwt : null;
  }

  public getUser(): string | null {
    const user: string | null = this.cookieService.getCookie('user');
    return user ? JSON.parse(user) : null;
  }

  public getUserRoles(): string | null {
    const user: string | null = this.cookieService.getCookie('user');
    return user ? JSON.parse(user).roles : null;
  }

  public clear(): void {
    this.cookieService.deleteCookie('authToken');
    this.cookieService.deleteCookie('user');
  }
}
