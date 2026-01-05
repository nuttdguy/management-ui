import { Photo } from './photo';
import { Address } from './address';

export interface Restaurant {
  id?: string | number;
  name: string;
  description?: string;
  email?: string;
  url?: string;
  phone: string;
  address: Address;
  photos: Photo[];
  user?: any;
}
