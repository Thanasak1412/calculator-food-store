export type ItemID = 'Red' | 'Green' | 'Blue' | 'Yellow' | 'Pink' | 'Purple' | 'Orange';

export interface MenuItem {
  id: ItemID;
  name: string;
  price: number;
}

export interface OrderItem {
  itemId: ItemID;
  quantity: number;
}

export interface Order {
  items: OrderItem[];
  isMember: boolean;
}

export interface Bill {
  subTotal: number;
  bundleDiscount: number;
  memberDiscount: number;
  finalTotal: number;
}
