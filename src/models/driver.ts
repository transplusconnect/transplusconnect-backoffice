import { type AppUser, appUserSchema } from '@/models/appUser.ts'
import * as z from 'zod'

export interface Driver {
  id:                     string;
  user:                   AppUser;
  rib_number:             string|null;
  identity_card_front_url:      string|null;
  identity_card_back_url:      string|null;
  facial_photo_url:       string|null;
  licence_file_url:       string|null;
  gray_card_file_url:     string|null;
  professional_rc_url:    string|null;
  controle_technical_url: string|null;
  siret_number:           string|null;
  is_account_validated:   number;
  account_number:         string|null;
  birthday:               Date|null;
  country_code:           string;
  city:                   string|null;
  postal_code:            string|null;
  address_line_1:         string|null;
  address_line_2:         string|null;
  order_volume:           string|null;
  balance:number|undefined;
  created_at:             Date;
  updated_at:             Date;
}

export const driverSchema = z.object({
  id: z.string(),
  user: appUserSchema, // Replace with a proper AppUser schema if needed
  rib_number: z.string().nullable(),
  identity_card_front_url: z.string().nullable(),
  identity_card_back_url: z.string().nullable(),
  facial_photo_url: z.string().nullable(),
  licence_file_url: z.string().nullable(),
  gray_card_file_url: z.string().nullable(),
  professional_rc_url: z.string().nullable(),
  controle_technical_url: z.string().nullable(),
  siret_number: z.string().nullable(),
  is_account_validated: z.number(),
  account_number: z.string().nullable(),
  birthday: z.date().nullable(),
  country_code: z.string(),
  city: z.string().nullable(),
  postal_code: z.string().nullable(),
  address_line_1: z.string().nullable(),
  address_line_2: z.string().nullable(),
  order_volume: z.string().nullable(),
  balance: z.number().optional(),
  created_at: z.date(),
  updated_at: z.date()
})
