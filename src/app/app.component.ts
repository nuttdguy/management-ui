import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { AuthService } from './api/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent implements OnInit {
  isMenuOpen = true;  // Changed from false to true - sidebar visible by default
  isLoggedIn = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Check if user is authenticated on init
    this.checkAuthStatus();
    
    // Re-check auth status on every navigation
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.checkAuthStatus();
      });
  }
  
  checkAuthStatus(): void {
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