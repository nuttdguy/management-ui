import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Dish } from '../models/dish';

@Injectable({
  providedIn: 'root'
})
export class DishService {
  constructor(private httpClient: HttpClient) {}

  loadDishes(): Observable<Dish[]> {
    return this.httpClient.get<Dish[]>('/restaurants/dishes');
  }

  getDish(id: string): Observable<Dish> {
    return this.httpClient.get<Dish>(`/restaurants/dishes/${id}`);
  }

  addDish(dish: Dish): Observable<Dish> {
    return this.httpClient.post<Dish>('/restaurants/dishes', dish);
  }

  updateDish(id: string, dish: Dish): Observable<Dish> {
    return this.httpClient.put<Dish>(`/restaurants/dishes/${id}`, dish);
  }

  deleteDish(id: string): Observable<any> {
    return this.httpClient.delete(`/restaurants/dishes/${id}`);
  }
}