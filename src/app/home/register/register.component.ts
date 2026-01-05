import { Component, OnInit, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormControl,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { Router, NavigationStart } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { AuthService } from '../../api/auth.service';
import { RegisterValidators } from '../../validators/register.validators';
import { InputComponent } from '../../shared/input/input.component';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputComponent],
})
export class RegisterComponent implements OnInit, OnDestroy {
  userName!: FormControl;
  firstName!: FormControl;
  lastName!: FormControl;
  password!: FormControl;
  confirmPassword!: FormControl;
  registerForm!: FormGroup;
  message = signal('');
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
    this.message.set('');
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
    this.message.set(data.message);
    setTimeout(() => {
      this.message.set('');
    }, 10000);
  }
}
