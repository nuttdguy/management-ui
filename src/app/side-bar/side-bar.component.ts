import { Component, EventEmitter, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { AuthService } from '../api/auth.service';

interface MenuItem {
  label: string;
  icon: string;
  route?: string;
  children?: MenuItem[];
  expanded?: boolean;
}

@Component({
    selector: 'app-side-bar',
    templateUrl: './side-bar.component.html',
    styleUrls: ['./side-bar.component.scss'],
    standalone: true,
    imports: [CommonModule, RouterModule]
})
export class SideBarComponent {
  @Output() onNavigate = new EventEmitter<void>();
  
  expandedItems = signal<{ [key: string]: boolean }>({});
  
  menuItems: MenuItem[] = [
    {
      label: 'Overview',
      icon: 'chart',
      route: '/dashboard'
    },
    {
      label: 'Restaurants',
      icon: 'building',
      route: '/dashboard/restaurants'
    },
    {
      label: 'Dishes',
      icon: 'food',
      route: '/dashboard/dishes'
    },
    {
      label: 'Profile',
      icon: 'user',
      route: '/dashboard/profile'
    }
  ];

  constructor(private authService: AuthService, private router: Router) {}

  toggleExpand(itemLabel: string): void {
    this.expandedItems.update(items => ({
      ...items,
      [itemLabel]: !items[itemLabel]
    }));
  }

  navigate(route: string | undefined): void {
    if (route) {
      this.router.navigate([route]);
      this.onNavigate.emit();
    }
  }

  logout(): void {
    this.authService.logout().subscribe({
      next: () => {
        this.authService.clear();
        this.router.navigate(['/']);
        this.onNavigate.emit();
      },
      error: (err) => {
        console.log(err);
        this.authService.clear();
        this.router.navigate(['/']);
        this.onNavigate.emit();
      },
      complete: () => console.log('Logout complete...'),
    });
  }

  getIcon(iconName: string): string {
    const icons: { [key: string]: string } = {
      chart: 'M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z',
      building: 'M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 3h18M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5',
      food: 'M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z',
      user: 'M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21c-4.211 0-7.834-2.355-9.749-5.75m11.963 0a8.966 8.966 0 01-7.214 3.923M12 21c4.211 0 7.834-2.355 9.749-5.75'
    };
    return icons[iconName] || '';
  }
}