import { Component, Input, OnInit, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { Router, NavigationStart } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { AuthService } from '../../api/auth.service';
import { InputComponent } from '../../shared/input/input.component';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss'],
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, InputComponent]
})
export class LoginComponent implements OnInit, OnDestroy {
  @Input() isHidden = false;
  message = signal('');
  private destroy$ = new Subject<void>();

  userName = new FormControl('', [Validators.required, Validators.email]);
  password = new FormControl('', [Validators.required]);

  loginForm = new FormGroup({
    userName: this.userName,
    password: this.password,
  });

  forgotForm = new FormGroup({
    userName: this.userName,
  });

  constructor(private authService: AuthService, private router: Router) {
    this.router.events
      .pipe(takeUntil(this.destroy$))
      .subscribe((event) => {
        if (event instanceof NavigationStart) {
          this.resetForms();
        }
      });
  }

  ngOnInit(): void {}

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  resetForms(): void {
    this.loginForm.reset();
    this.forgotForm.reset();
    this.message.set('');
  }

  switchView() {
    this.isHidden = !this.isHidden;
  }

  login() {
    this.authService.login(this.loginForm).subscribe({
      next: (res: HttpResponse<any>) => {
        this.authService.setAuthHeaderToCookiesStorage(res.headers);
        this.router.navigate(['dashboard']);
      },
      error: (err: HttpErrorResponse) => {
        console.error('Login error:', err);
        
        // Handle different error scenarios
        let errorMessage = 'An error occurred during login';
        
        if (err.status === 401) {
          errorMessage = 'Invalid email or password. Please try again.';
        } else if (err.status === 0) {
          errorMessage = 'Unable to connect to server. Please check your connection.';
        } else if (err.error?.message) {
          errorMessage = err.error.message;
        } else if (err.statusText) {
          errorMessage = err.statusText;
        }
        
        this.displayMessage({ message: errorMessage });
      },
      complete: () => {
        this.loginForm.reset();
      },
    });
  }

  forgot() {
    this.authService.forgotPwd(this.forgotForm).subscribe({
      next: (res: HttpResponse<any>) => {
        this.displayMessage(res.body);
      },
      error: (err) => {
        this.displayMessage('Something went wrong ...');
      },
      complete: () => {
        this.forgotForm.reset();
      },
    });
  }

  displayMessage(data: any) {
    const messageText = typeof data === 'string' ? data : data?.message || 'An error occurred';
    this.message.set(messageText);
    setTimeout(() => {
      this.message.set('');
    }, 5000);
  }
}