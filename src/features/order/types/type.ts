import type { CartItem } from "../../cart/types/type";

export type OrderType = {
  id: string;
  customer: string;
  phone: string;
  address: string;
  status: string;
  priority: boolean;
  estimatedDelivery: string;
  cart: CartItem[];
  position: string;
  orderPrice: number;
  priorityPrice: number;
};

export type ErrorsType = Record<string, string>;
