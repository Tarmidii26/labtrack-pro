  import type { Item } from '../types';

const STORAGE_KEY = 'labtrack_data';

//Data Dummy
const initialData: Item[] = [
  {
    id: '1',
    name: 'Glass ',
    category: 'Equipment',
    quantity: 5,
    location: 'Lab A - Shelf 2',
    image: '/gelas.jpg',
    lastUpdated: '2026-01-31'
  },
  {
    id: '2',
    name: 'Sulfuric Acid (H2SO4)',
    category: 'Chemical',
    quantity: 2,
    location: 'Chemical Storage - Cabinet B',
    image: '/acid.jpg',
    lastUpdated: '2026-01-31'
  },
  {    
    id: '3',
    name: 'Microscope',
    category: 'Equipment',  
    quantity: 3,
    location: 'Lab B - Shelf 1',
    image: '/microscope.jpg',
    lastUpdated: '2026-01-31',
  }, 
];

export const getItems = (): Item[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : initialData;
};

export const saveItem = (item: Item) => {
  const items = getItems();
  const existingIndex = items.findIndex((i) => i.id === item.id);
  
  if (existingIndex >= 0) {
    items[existingIndex] = item; // Update
  } else {
    items.push(item); // Create
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};

export const deleteItem = (id: string) => {
  const items = getItems().filter((i) => i.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};