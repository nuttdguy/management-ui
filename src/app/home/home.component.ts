import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  standalone: true,
  imports: [CommonModule, LoginComponent, RegisterComponent],
})
export class HomeComponent implements OnInit {
  registerActive = signal(false);
  loginActive = signal(true);

  constructor() {}

  ngOnInit(): void {}

  showLogin() {
    this.registerActive.set(false);
    this.loginActive.set(true);
  }

  showRegister() {
    this.registerActive.set(true);
    this.loginActive.set(false);
  }
}
