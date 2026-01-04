import { Component, OnInit } from '@angular/core';
import { AuthService } from './api/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent implements OnInit {
  isMenuOpen = false;
  isLoggedIn = false;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    // Check if user is authenticated
    const token = this.authService.getAuthToken();
    this.isLoggedIn = !!token;
  }

  showMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  logOut(isLoggedOut: boolean): void {
    this.isMenuOpen = false;
    this.isLoggedIn = !isLoggedOut;
  }
}