export type Category = 'All' | 'Plov' | 'Salads' | 'Drinks';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<Category, 'All'>;
  priceUzs: number;
  prepMinutes: number;
  description: string;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'plov-tashkent',
    name: 'Tashkent Plov',
    category: 'Plov',
    priceUzs: 45000,
    prepMinutes: 60,
    description: 'Traditional wedding-style plov with tender beef, yellow carrots, chickpeas, and fragrant cumin rice.',
  },
  {
    id: 'plov-samarkand',
    name: 'Samarkand Plov',
    category: 'Plov',
    priceUzs: 48000,
    prepMinutes: 60,
    description: 'Layered plov served with tender lamb, garlic head, and sweet raisins.',
  },
  {
    id: 'salad-achichuk',
    name: 'Achichuk Salad',
    category: 'Salads',
    priceUzs: 15000,
    prepMinutes: 10,
    description: 'Freshly sliced ripe tomatoes, crisp sweet onions, and a touch of basil and chili.',
  },
  {
    id: 'salad-choban',
    name: 'Fresh Garden Salad',
    category: 'Salads',
    priceUzs: 18000,
    prepMinutes: 10,
    description: 'Cucumbers, tomatoes, bell peppers, and herbs dressed with olive oil.',
  },
  {
    id: 'drink-green-tea',
    name: 'Green Tea (Pot)',
    category: 'Drinks',
    priceUzs: 12000,
    prepMinutes: 5,
    description: 'Classic hot Uzbek green tea (No. 95) served in a traditional teapot.',
  },
  {
    id: 'drink-kompot',
    name: 'Berry Kompot',
    category: 'Drinks',
    priceUzs: 16000,
    prepMinutes: 5,
    description: 'Chilled homemade drink made from seasonal berries and apples.',
  },
];

export const DATES = ['Friday', 'Saturday', 'Sunday'];
export const TIME_SLOTS = ['18:00', '19:00', '20:00', '21:00'];

// Simulate one busy slot to demonstrate the UML [no free table] branch
export function isTableFree(date: string, time: string, guests: number): boolean {
  if (date === 'Saturday' && time === '20:00' && guests > 4) return false;
  return true;
}

export function formatUzs(amount: number): string {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' UZS';
}
