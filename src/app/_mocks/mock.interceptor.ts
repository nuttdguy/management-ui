import { Injectable } from '@angular/core';
import { HttpEvent, HttpInterceptor, HttpHandler, HttpRequest, HttpResponse } from '@angular/common/http';
import { Observable, of, delay } from 'rxjs';
import { MOCK_USER, MOCK_RESTAURANTS, MOCK_DISHES } from './mock-data';

@Injectable()
export class MockInterceptor implements HttpInterceptor {
  private mockAuthToken = 'mock-jwt-token-' + Date.now();
  private useMock = true; // Set to false to use real API

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    if (!this.useMock) {
      return next.handle(req);
    }

    // Login endpoint
    if (req.url.includes('auth/login')) {
      // Try to get credentials from headers first (AuthService sends them here)
      let userName = req.headers.get('userName');
      let password = req.headers.get('password');
      
      // Fallback to body if not in headers
      if (!userName && !password && req.body) {
        userName = req.body.userName;
        password = req.body.password;
      }

      console.log('Login attempt:', { userName, mockUser: MOCK_USER.userName });

      if (userName === MOCK_USER.userName && password === MOCK_USER.password) {
        const response = new HttpResponse({
          status: 200,
          statusText: 'OK',
          headers: req.headers
            .set('authorization', this.mockAuthToken)
            .set('userName', MOCK_USER.userName),
          body: { message: 'Login successful' },
        });
        return of(response).pipe(delay(500));
      } else {
        return of(
          new HttpResponse({
            status: 401,
            statusText: 'Unauthorized',
            body: { message: 'Invalid credentials' },
          })
        ).pipe(delay(500));
      }
    }

    // Register endpoint
    if (req.url.includes('auth/register')) {
      return of(
        new HttpResponse({
          status: 201,
          statusText: 'Created',
          body: { message: 'Registration successful' },
        })
      ).pipe(delay(500));
    }

    // Forgot password endpoint
    if (req.url.includes('auth/password/forgot')) {
      return of(
        new HttpResponse({
          status: 200,
          statusText: 'OK',
          body: { message: 'Password reset email sent' },
        })
      ).pipe(delay(500));
    }

    // Logout endpoint
    if (req.url.includes('auth/logout')) {
      return of(
        new HttpResponse({
          status: 200,
          statusText: 'OK',
          body: { message: 'Logout successful' },
        })
      ).pipe(delay(300));
    }

    // Get restaurants
    if (req.url === 'restaurants' && req.method === 'GET') {
      return of(
        new HttpResponse({
          status: 200,
          statusText: 'OK',
          body: MOCK_RESTAURANTS,
        })
      ).pipe(delay(800));
    }

    // Get single restaurant
    if (req.url.match(/^restaurants\/[^\/]+$/) && req.method === 'GET') {
      const id = req.url.split('/')[1];
      const restaurant = MOCK_RESTAURANTS.find((r) => r.id === id);
      return of(
        new HttpResponse({
          status: restaurant ? 200 : 404,
          statusText: restaurant ? 'OK' : 'Not Found',
          body: restaurant || { message: 'Restaurant not found' },
        })
      ).pipe(delay(500));
    }

    // Add restaurant
    if (req.url === 'restaurants' && req.method === 'POST') {
      const newRestaurant = {
        id: Date.now().toString(),
        ...req.body,
        photos: [
          {
            id: '1',
            name: 'Default',
            photoUrl: 'https://via.placeholder.com/400',
          },
        ],
      };
      MOCK_RESTAURANTS.push(newRestaurant);
      return of(
        new HttpResponse({
          status: 201,
          statusText: 'Created',
          body: newRestaurant,
        })
      ).pipe(delay(500));
    }

    // Update restaurant
    if (req.url.match(/^restaurants\/[^\/]+$/) && req.method === 'PUT') {
      const id = req.url.split('/')[1];
      const index = MOCK_RESTAURANTS.findIndex((r) => r.id === id);
      if (index !== -1) {
        MOCK_RESTAURANTS[index] = { id, ...req.body };
      }
      return of(
        new HttpResponse({
          status: 200,
          statusText: 'OK',
          body: MOCK_RESTAURANTS[index] || { message: 'Restaurant not found' },
        })
      ).pipe(delay(500));
    }

    // Delete restaurant
    if (req.url.match(/^restaurants\/[^\/]+$/) && req.method === 'DELETE') {
      const id = req.url.split('/')[1];
      const index = MOCK_RESTAURANTS.findIndex((r) => r.id === id);
      if (index !== -1) {
        MOCK_RESTAURANTS.splice(index, 1);
      }
      return of(
        new HttpResponse({
          status: 204,
          statusText: 'No Content',
        })
      ).pipe(delay(500));
    }

    // Get dishes
    if (req.url === '/restaurants/dishes' && req.method === 'GET') {
      return of(
        new HttpResponse({
          status: 200,
          statusText: 'OK',
          body: MOCK_DISHES,
        })
      ).pipe(delay(800));
    }

    // Get single dish
    if (req.url.match(/^\/restaurants\/dishes\/[^\/]+$/) && req.method === 'GET') {
      const id = req.url.split('/')[3];
      const dish = MOCK_DISHES.find((d) => d.id === id);
      return of(
        new HttpResponse({
          status: dish ? 200 : 404,
          statusText: dish ? 'OK' : 'Not Found',
          body: dish || { message: 'Dish not found' },
        })
      ).pipe(delay(500));
    }

    // Add dish
    if (req.url === '/restaurants/dishes' && req.method === 'POST') {
      const newDish = {
        id: Date.now().toString(),
        ...req.body,
        photo: {
          id: '1',
          name: 'Default',
          photoUrl: 'https://via.placeholder.com/300',
        },
      };
      MOCK_DISHES.push(newDish);
      return of(
        new HttpResponse({
          status: 201,
          statusText: 'Created',
          body: newDish,
        })
      ).pipe(delay(500));
    }

    // Update dish
    if (req.url.match(/^\/restaurants\/dishes\/[^\/]+$/) && req.method === 'PUT') {
      const id = req.url.split('/')[3];
      const index = MOCK_DISHES.findIndex((d) => d.id === id);
      if (index !== -1) {
        MOCK_DISHES[index] = { id, ...req.body };
      }
      return of(
        new HttpResponse({
          status: 200,
          statusText: 'OK',
          body: MOCK_DISHES[index] || { message: 'Dish not found' },
        })
      ).pipe(delay(500));
    }

    // Delete dish
    if (req.url.match(/^\/restaurants\/dishes\/[^\/]+$/) && req.method === 'DELETE') {
      const id = req.url.split('/')[3];
      const index = MOCK_DISHES.findIndex((d) => d.id === id);
      if (index !== -1) {
        MOCK_DISHES.splice(index, 1);
      }
      return of(
        new HttpResponse({
          status: 204,
          statusText: 'No Content',
        })
      ).pipe(delay(500));
    }

    // Pass through for any unmatched requests
    return next.handle(req);
  }
}
