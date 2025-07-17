import type { AppUser } from '@/models/appUser.ts'
import type { Order } from '@/models/order.ts'

export interface Review {
  id:      string;
  content: string;
  rating:  number;
  user_id: string;
  user:AppUser|null;
  order:Order|null;
  created_at: Date|null;
  updated_at: Date|null;
}
