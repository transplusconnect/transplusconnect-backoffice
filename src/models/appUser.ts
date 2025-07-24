import type { Driver } from '@/models/driver.ts'

export interface AppUser {
  id:           string;
  last_name:    string;
  first_name:   string;
  email:        string;
  role:         string;
  phone_number: string;
  verified:     number;
  transporter?: Driver;
}

