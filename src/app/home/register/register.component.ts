import { Component, OnInit, OnDestroy } from '@angular/core';
import {
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Router, NavigationStart } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { AuthService } from '../../api/auth.service';
import { RegisterValidators } from '../../validators/register.validators';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
})
export class RegisterComponent implements OnInit, OnDestroy {
  userName!: FormControl;
  firstName!: FormControl;
  lastName!: FormControl;
  password!: FormControl;
  confirmPassword!: FormControl;
  registerForm!: FormGroup;
  message: string = '';
  private destroy$ = new Subject<void>();

  constructor(private authService: AuthService, private router: Router) {
    this.router.events
      .pipe(takeUntil(this.destroy$))
      .subscribe((event) => {
        if (event instanceof NavigationStart) {
          this.resetForm();
        }
      });
  }

  ngOnInit(): void {
    this.createFormControls();
    this.createFormGroup();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  resetForm(): void {
    this.registerForm.reset();
    this.message = '';
  }

  createFormControls() {
    this.userName = new FormControl('', [
      Validators.required,
      Validators.email,
      Validators.minLength(2),
    ]);
    this.firstName = new FormControl('', [
      Validators.required,
      Validators.minLength(2),
    ]);
    this.lastName = new FormControl('', [
      Validators.required,
      Validators.minLength(2),
    ]);
    this.password = new FormControl('', [
      Validators.required,
      Validators.pattern(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[$@$!%?&])[A-Za-z\d$@$!%?&]{8,}$/gm
      ),
    ]);
    this.confirmPassword = new FormControl('', [Validators.required]);
  }

  createFormGroup() {
    this.registerForm = new FormGroup(
      {
        userName: this.userName,
        firstName: this.firstName,
        lastName: this.lastName,
        password: this.password,
        confirmPassword: this.confirmPassword,
      },
      [RegisterValidators.match('password', 'confirmPassword')]
    );
  }

  register() {
    this.authService.register(this.registerForm).subscribe({
      next: (res) => {
        this.displayMessage(res);
        this.registerForm.reset();
      },
      error: (err) => {
        this.displayMessage(err.error);
      },
    });
  }

  displayMessage(data: any) {
    this.message = data.message;
    setTimeout(() => {
      this.message = '';
    }, 10000);
  }
}