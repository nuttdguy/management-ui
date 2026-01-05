import { Restaurant } from '../models/restaurant';
import { Dish } from '../models/dish';

export const MOCK_USER = {
  userName: 'admin@example.com',
  password: 'Admin123!',
  firstName: 'Admin',
  lastName: 'User',
  roles: ['ADMIN'],
};

export const MOCK_RESTAURANTS: Restaurant[] = [
  {
    id: '1',
    name: 'Italian Bistro',
    description: 'Authentic Italian cuisine with handmade pasta and wood-fired pizza',
    phone: '5551234567',
    email: 'info@italianbistro.com',
    address: {
      street: '123 Main Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
    },
    photos: [
      {
        id: '1',
        name: 'Italian Bistro Main',
        photoUrl: 'https://images.unsplash.com/photo-1517521318897-c32b13d5ec7f?w=400',
      },
    ],
  },
  {
    id: '2',
    name: 'Tokyo Express',
    description: 'Premium Japanese sushi and ramen restaurant with fresh ingredients',
    phone: '5559876543',
    email: 'contact@tokyoexpress.com',
    address: {
      street: '456 Oak Avenue',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90001',
    },
    photos: [
      {
        id: '2',
        name: 'Tokyo Express Main',
        photoUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
      },
    ],
  },
  {
    id: '3',
    name: 'El Mariachi',
    description: 'Traditional Mexican flavors with homemade tortillas and fresh salsas',
    phone: '5552223333',
    email: 'hello@elmariachi.com',
    address: {
      street: '789 Elm Street',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94102',
    },
    photos: [
      {
        id: '3',
        name: 'El Mariachi Main',
        photoUrl: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400',
      },
    ],
  },
  {
    id: '4',
    name: 'The Grill House',
    description: 'Premium steakhouse with certified Angus beef and fine wines',
    phone: '5554445555',
    email: 'reservations@grillhouse.com',
    address: {
      street: '321 Pine Road',
      city: 'Chicago',
      state: 'IL',
      zipCode: '60601',
    },
    photos: [
      {
        id: '4',
        name: 'The Grill House Main',
        photoUrl: 'https://images.unsplash.com/photo-1504674900769-02538ea7c3fa?w=400',
      },
    ],
  },
];

export const MOCK_DISHES: Dish[] = [
  {
    id: '1',
    name: 'Margherita Pizza',
    description: 'Classic wood-fired pizza with fresh mozzarella and basil',
    price: 16.99,
    category: 'Pizza',
    photo: {
      id: '1',
      name: 'Margherita',
      photoUrl: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=300',
    },
  },
  {
    id: '2',
    name: 'Fettuccine Alfredo',
    description: 'Creamy Alfredo sauce with fresh egg fettuccine',
    price: 14.99,
    category: 'Pasta',
    photo: {
      id: '2',
      name: 'Fettuccine',
      photoUrl: 'https://images.unsplash.com/photo-1645112411341-6c4ee32510d8?w=300',
    },
  },
  {
    id: '3',
    name: 'California Roll',
    description: 'Fresh imitation crab, avocado, and cucumber',
    price: 12.99,
    category: 'Sushi',
    photo: {
      id: '3',
      name: 'California Roll',
      photoUrl: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300',
    },
  },
  {
    id: '4',
    name: 'Tonkotsu Ramen',
    description: 'Rich pork bone broth with chashu pork and soft boiled egg',
    price: 13.99,
    category: 'Ramen',
    photo: {
      id: '4',
      name: 'Tonkotsu',
      photoUrl: 'https://images.unsplash.com/photo-1618164436241-4473940571db?w=300',
    },
  },
  {
    id: '5',
    name: 'Carne Asada Tacos',
    description: 'Grilled marinated beef with cilantro and onion',
    price: 11.99,
    category: 'Tacos',
    photo: {
      id: '5',
      name: 'Carne Asada',
      photoUrl: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=300',
    },
  },
  {
    id: '6',
    name: 'Ribeye Steak',
    description: '16oz Prime Ribeye with garlic butter and truffle fries',
    price: 45.99,
    category: 'Steak',
    photo: {
      id: '6',
      name: 'Ribeye',
      photoUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300',
    },
  },
];
