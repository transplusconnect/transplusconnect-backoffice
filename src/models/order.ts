import type { AppUser } from '@/models/appUser.ts'
import type { Driver } from '@/models/driver.ts'

export  interface Order {
  id:                     string;
  user_id:                string;
  user: AppUser|null;
  nature_id:              string;
  weight:                 string;
  weight_unit:            string;
  code:                   string;
  type:                   string;
  volume:                 string;
  description:            string|null;
  estimated_time:         number;
  estimated_price:        string|null;
  estimated_distance:     string|null;
  floor_number:           number|null;
  photo_1_url:            string|null;
  photo_2_url:            string|null;
  help_loading:           boolean;
  status:                 "pending"|"accepted"|"on_road"|"on_delivery"|"delivered";
  accepted_at:            null|Date;
  retrieved_at:           null|Date;
  delivered_at:           null|Date;
  is_reserved:            boolean;
  expected_delivery_date: null|Date;
  expected_delivery_time: null|Date;
  is_reviewed:            boolean;
  is_paid:                boolean;
  locations:              Location[];
  nature:                 Nature;
  constituants:           Constituant[];
  transporter_id:         null|string;
  transporter : Driver|null;
  delivery_price:         number|null;
  help_loading_price:     number|null;
  app_maintenance_fee:    number|null;
  total_price:            number|null;
  created_at:             Date;
  updated_at:             Date;
}


export interface Constituant {
  id:         string;
  nature_id:  string;
  name:       string;
  created_at: Date;
  updated_at: Date;
}

export interface Location {
  id:                    string;
  departure:             string;
  departure_longitude:   string;
  departure_latitude:    string;
  destination:           string;
  destination_longitude: string;
  destination_latitude:  string;
}

export interface Nature {
  id:          string;
  name:        string;
  description: string;
  image_url:   string;
}
