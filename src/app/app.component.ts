import { Component, OnInit, signal } from '@angular/core';
import { Router, NavigationEnd, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';
import { AuthService } from './api/auth.service';
import { SideBarComponent } from './side-bar/side-bar.component';
import { TopBarComponent } from './top-bar/top-bar.component';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterOutlet, SideBarComponent, TopBarComponent],
})
export class AppComponent implements OnInit {
  isMenuOpen = signal(true);
  isLoggedIn = signal(false);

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
    this.isLoggedIn.set(!!token);
  }

  showMenu(): void {
    this.isMenuOpen.update(value => !value);
  }

  logOut(isLoggedOut: boolean): void {
    this.isMenuOpen.set(false);
    this.isLoggedIn.set(!isLoggedOut);
  }
}