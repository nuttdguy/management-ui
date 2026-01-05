import { Routes, UrlSerializer } from '@angular/router';
import { AddDishComponent } from './dish/add-dish/add-dish.component';
import { AddRestaurantComponent } from './restaurant/add-restaurant/add-restaurant.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { DishesComponent } from './dish/dishes/dishes.component';
import { EditDishComponent } from './dish/edit-dish/edit-dish.component';
import { EditRestaurantComponent } from './restaurant/edit-restaurant/edit-restaurant.component';
import { HomeComponent } from './home/home.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { RestaurantsComponent } from './restaurant/restaurants/restaurants.component';
import { authGuard } from './guards/auth.guard';
import { loginGuard } from './guards/login.guard';

export const APP_ROUTES: Routes = [
  { path: '', component: HomeComponent, canActivate: [loginGuard] },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    children: [
      { path: '', component: DashboardComponent },
      { path: 'restaurants', component: RestaurantsComponent },
      { path: 'restaurants/add', component: AddRestaurantComponent },
      { path: 'restaurants/edit/:id', component: EditRestaurantComponent },
      { path: 'dishes', component: DishesComponent },
      { path: 'dishes/add', component: AddDishComponent },
      { path: 'dishes/edit/:id', component: EditDishComponent },
    ],
  },
  { path: '**', component: NotFoundComponent },
];

export const APP_ROUTE_CONFIG = {
  enableTracing: false,
  useHash: false,
  scrollPositionRestoration: 'enabled' as const,
  paramsInheritanceStrategy: 'always' as const,
  relativeLinkResolution: 'corrected' as const,
  malformedUriErrorHandler: (
    error: URIError,
    urlSerializer: UrlSerializer,
    url: string
  ) => urlSerializer.parse('/not-found'),
};