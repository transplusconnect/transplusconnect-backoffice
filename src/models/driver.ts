import { type AppUser } from '@/models/appUser.ts'

export interface Driver {
  id:                     string;
  user?:                   AppUser;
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

