import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withInMemoryScrolling, withHashLocation } from '@angular/router';
import { provideHttpClient, withInterceptors, withXsrfConfiguration, HTTP_INTERCEPTORS } from '@angular/common/http';
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';

import { AppComponent } from './app/app.component';
import { APP_ROUTES, APP_ROUTE_CONFIG } from './app/app-routing.module';
import { MockInterceptor } from './app/_mocks/mock.interceptor';
import { environment } from './environments/environment';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(APP_ROUTES, 
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled' }),
      withHashLocation()
    ),
    provideHttpClient(
      withXsrfConfiguration({
        cookieName: 'XSRF-TOKEN',
        headerName: 'X-XSRF-TOKEN',
      })
    ),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: MockInterceptor,
      multi: true,
    },
  ],
};

if (environment.production) {
  import('@angular/core').then(core => core.enableProdMode());
}

bootstrapApplication(AppComponent, {...appConfig, providers: [provideZoneChangeDetection(), ...appConfig.providers]})
  .catch(err => console.error(err));
