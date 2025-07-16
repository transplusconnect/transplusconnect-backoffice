import type { AppUser } from '@/models/appUser.ts'

export interface Payout{
  id: string;
  user: AppUser|undefined;
  payout_id: string;
  amount: number;
  arrival_date: string;
  created_at: Date;
  updated_at: Date;
}
