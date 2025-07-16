import type { AppUser } from '@/models/appUser.ts'

export interface Payment {
  id:             string;
  order_id:       string;
  user_id:        string;
  amount:         string;
  status:         "paid"|"pending"|"failed";
  transaction_id: string;
  provider:       string;
  created_at:     Date;
  updated_at:     Date;
  deleted_at:     null;
  user:           AppUser;
}
