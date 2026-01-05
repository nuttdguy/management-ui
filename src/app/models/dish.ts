import { Photo } from './photo';

export interface Dish {
  id?: string;
  name: string;
  description: string;
  price: string | number;
  category?: string;
  photo?: Photo;
  photos?: Photo[];
  restaurantId?: string;
}
