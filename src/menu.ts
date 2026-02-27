import { MenuItem, ItemID } from './types';

export const MENU: Record<ItemID, MenuItem> = {
  Red: { id: 'Red', name: 'Red set', price: 50 },
  Green: { id: 'Green', name: 'Green set', price: 40 },
  Blue: { id: 'Blue', name: 'Blue set', price: 30 },
  Yellow: { id: 'Yellow', name: 'Yellow set', price: 50 },
  Pink: { id: 'Pink', name: 'Pink set', price: 80 },
  Purple: { id: 'Purple', name: 'Purple set', price: 90 },
  Orange: { id: 'Orange', name: 'Orange set', price: 120 },
};

// Start Helper to identify specific logic groups
export const BUNDLE_ELIGIBLE_ITEMS: Set<ItemID> = new Set(['Green', 'Pink', 'Orange']);
